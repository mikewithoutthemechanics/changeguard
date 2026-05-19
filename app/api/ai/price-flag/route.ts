import { NextRequest, NextResponse } from "next/server";

const PRICING_PROMPT = `
You are a quantity surveyor in South Africa. Review these line items against the SA benchmark rates provided.
Flag any item where the claimed rate differs from benchmark by more than 15%.

Benchmark rates context: These are ASAQS-aligned approximate rates for 2024 in ZAR.

Return ONLY valid JSON matching this schema:
{
  "flags": [
    {
      "item_description": string,
      "claimed_rate": number,
      "benchmark_rate": number,
      "variance_pct": number,
      "flag_severity": "info" | "warning" | "critical"
    }
  ]
}
`;

const SA_UNIT_RATES = {
  earthworks: {
    bulk_excavation_soft: { unit: "m³", rate: 180 },
    bulk_excavation_rock: { unit: "m³", rate: 850 },
    fill_and_compact: { unit: "m³", rate: 120 },
  },
  concrete: {
    blinding_100mm: { unit: "m²", rate: 280 },
    slab_on_grade_150mm: { unit: "m²", rate: 680 },
    suspended_slab_200mm: { unit: "m²", rate: 1450 },
    columns_in_situ: { unit: "m³", rate: 4200 },
  },
  reinforcing: {
    high_yield_bars: { unit: "kg", rate: 22 },
    mesh_ref193: { unit: "m²", rate: 145 },
  },
  formwork: {
    slabs: { unit: "m²", rate: 680 },
    columns: { unit: "m²", rate: 2800 },
    walls: { unit: "m²", rate: 920 },
  },
  masonry: {
    brick_220mm: { unit: "m²", rate: 680 },
    plaster_internal: { unit: "m²", rate: 180 },
  },
  waterproofing: {
    torch_on_membrane: { unit: "m²", rate: 420 },
    crystalline_admix: { unit: "m²", rate: 380 },
  },
};

function findBenchmarkRate(description: string, unit: string): number | null {
  const descLower = description.toLowerCase();
  
  // Simple keyword matching - in production, use more sophisticated matching
  if (descLower.includes("excav") && descLower.includes("rock")) return SA_UNIT_RATES.earthworks.bulk_excavation_rock.rate;
  if (descLower.includes("excav")) return SA_UNIT_RATES.earthworks.bulk_excavation_soft.rate;
  if (descLower.includes("formwork") && descLower.includes("column")) return SA_UNIT_RATES.formwork.columns.rate;
  if (descLower.includes("formwork") && descLower.includes("slab")) return SA_UNIT_RATES.formwork.slabs.rate;
  if (descLower.includes("formwork")) return SA_UNIT_RATES.formwork.slabs.rate;
  if (descLower.includes("reinforce") || descLower.includes("steel")) return SA_UNIT_RATES.reinforcing.high_yield_bars.rate;
  if (descLower.includes("concrete") && descLower.includes("column")) return SA_UNIT_RATES.concrete.columns_in_situ.rate;
  if (descLower.includes("slab")) return SA_UNIT_RATES.concrete.slab_on_grade_150mm.rate;
  if (descLower.includes("brick")) return SA_UNIT_RATES.masonry.brick_220mm.rate;
  if (descLower.includes("plaster")) return SA_UNIT_RATES.masonry.plaster_internal.rate;
  if (descLower.includes("waterproof")) return SA_UNIT_RATES.waterproofing.torch_on_membrane.rate;
  
  return null;
}

export async function POST(req: NextRequest) {
  try {
    const { lineItems, projectId } = await req.json();

    if (!lineItems || !Array.isArray(lineItems)) {
      return NextResponse.json(
        { error: "lineItems array is required" },
        { status: 400 }
      );
    }

    const flags = [];

    for (const item of lineItems) {
      const benchmarkRate = findBenchmarkRate(item.description, item.unit);
      
      if (benchmarkRate) {
        const variancePct = ((item.rate_zar - benchmarkRate) / benchmarkRate) * 100;
        
        if (Math.abs(variancePct) > 15) {
          let severity: "info" | "warning" | "critical" = "info";
          if (Math.abs(variancePct) > 50) severity = "critical";
          else if (Math.abs(variancePct) > 30) severity = "warning";

          flags.push({
            item_description: item.description,
            claimed_rate: item.rate_zar,
            benchmark_rate: benchmarkRate,
            variance_pct: Math.round(variancePct * 10) / 10,
            flag_severity: severity,
          });
        }
      }
    }

    // If no flags found via simple matching, use Groq for more sophisticated analysis
    if (flags.length === 0) {
      const lineItemsText = lineItems
        .map((item: any) => `${item.description} | ${item.unit} | R${item.rate_zar}`)
        .join("\n");

      const groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: PRICING_PROMPT },
            { role: 'user', content: `Review these line items against SA construction rates:\n\n${lineItemsText}` }
          ],
          temperature: 0.1,
          max_tokens: 1000,
        }),
      });

      if (groqResponse.ok) {
        const data = await groqResponse.json();
        const content = data.choices[0]?.message?.content;
        if (content) {
          const jsonMatch = content.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            const groqResult = JSON.parse(jsonMatch[0]);
            flags.push(...groqResult.flags);
          }
        }
      }
    }

    return NextResponse.json({ flags });
  } catch (error) {
    console.error("Price flag error:", error);
    return NextResponse.json(
      { error: "Failed to check pricing" },
      { status: 500 }
    );
  }
}

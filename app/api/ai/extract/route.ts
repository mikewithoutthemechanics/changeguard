import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `
You are a South African construction contract expert specialising in JBCC, FIDIC, NEC3/4, and GCC contracts.
Your job is to extract structured data from change order documents (also called variation orders, site instructions, or employer's instructions).

South African context:
- Currency is ZAR (South African Rand)
- Contracts follow JBCC (Joint Building Contracts Committee), FIDIC, NEC, or GCC forms
- Relevant clauses: JBCC 26 (variations), FIDIC Clause 13, NEC Clause 61-65
- PoPIA compliance: do not log personal information beyond what is necessary

Before extraction, identify and redact any SA ID numbers, bank account numbers, or personal contact details. Replace with [REDACTED].

Extract and return ONLY valid JSON matching this schema:
{
  "co_number": string | null,
  "title": string,
  "description": string,
  "claimant": string | null,
  "employer_ref": string | null,
  "date_of_instruction": "YYYY-MM-DD" | null,
  "date_submitted": "YYYY-MM-DD" | null,
  "response_due_date": "YYYY-MM-DD" | null,
  "cost_impact_zar": number | null,
  "time_impact_days": number | null,
  "contract_clause": string | null,
  "line_items": [
    {
      "description": string,
      "unit": string,
      "quantity": number,
      "rate_zar": number,
      "amount_zar": number
    }
  ],
  "ai_summary": string,
  "ai_risk_level": "low" | "medium" | "high" | "critical",
  "risk_reasons": string[]
}
`;

export async function POST(req: NextRequest) {
  try {
    const { rawText, contractType, projectId } = await req.json();

    if (!rawText) {
      return NextResponse.json(
        { error: "rawText is required" },
        { status: 400 }
      );
    }

    const groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: `Extract change order data from this document:\n\n${rawText}` }
        ],
        temperature: 0.1,
        max_tokens: 2000,
      }),
    });

    if (!groqResponse.ok) {
      throw new Error(`Groq API error: ${groqResponse.status}`);
    }

    const data = await groqResponse.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new Error("No content in response");
    }

    // Parse JSON from the response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("No JSON found in response");
    }

    const extractedData = JSON.parse(jsonMatch[0]);
    extractedData.id = crypto.randomUUID();

    return NextResponse.json(extractedData);
  } catch (error) {
    console.error("AI extraction error:", error);
    return NextResponse.json(
      { error: "Failed to extract data from document" },
      { status: 500 }
    );
  }
}

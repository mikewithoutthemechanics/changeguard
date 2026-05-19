import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { createServerClient } from "@/lib/supabase/server";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const DUPLICATE_PROMPT = `
You are reviewing change orders for a South African construction project. 
Compare the NEW change order against the EXISTING change orders and determine if it is a duplicate or near-duplicate claim.

Consider duplicates when: same scope described differently, same cost claimed twice, same instruction reference, overlapping date ranges with identical work descriptions.

Return ONLY valid JSON matching this schema:
{
  "is_duplicate": boolean,
  "confidence": number (0.0-1.0),
  "duplicate_of_id": string | null,
  "reason": string
}
`;

export async function POST(req: NextRequest) {
  try {
    const { coId, projectId } = await req.json();

    if (!coId || !projectId) {
      return NextResponse.json(
        { error: "coId and projectId are required" },
        { status: 400 }
      );
    }

    // Fetch existing change orders for the project
    const supabase = await createServerClient();
    const { data: existingCOs, error } = await supabase
      .from("change_orders")
      .select("*")
      .eq("project_id", projectId)
      .neq("id", coId);

    if (error) {
      throw error;
    }

    if (!existingCOs || existingCOs.length === 0) {
      return NextResponse.json({
        is_duplicate: false,
        confidence: 0,
        duplicate_of_id: null,
        reason: "No existing change orders to compare",
      });
    }

    // Format existing COs for comparison
    const existingCOsText = existingCOs
      .map(
        (co: any) =>
          `CO-${co.co_number}: ${co.title} | Cost: R${co.cost_impact_zar} | Date: ${co.date_submitted}`
      )
      .join("\n");

    // Get the new CO details
    const { data: newCO } = await supabase
      .from("change_orders")
      .select("*")
      .eq("id", coId)
      .single();

    if (!newCO) {
      return NextResponse.json(
        { error: "Change order not found" },
        { status: 404 }
      );
    }

    const newCOText = `CO-${newCO.co_number}: ${newCO.title} | Cost: R${newCO.cost_impact_zar} | Date: ${newCO.date_submitted}`;

    // Call Claude to check for duplicates
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: DUPLICATE_PROMPT,
      messages: [
        {
          role: "user",
          content: `NEW CHANGE ORDER:\n${newCOText}\n\nEXISTING CHANGE ORDERS:\n${existingCOsText}\n\nIs the new CO a duplicate of any existing CO?`,
        },
      ],
    });

    const content = message.content[0];
    let result;

    if (content.type === "text") {
      const jsonMatch = content.text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        result = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error("No JSON found in response");
      }
    } else {
      throw new Error("Unexpected response type");
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Duplicate check error:", error);
    return NextResponse.json(
      { error: "Failed to check for duplicates" },
      { status: 500 }
    );
  }
}

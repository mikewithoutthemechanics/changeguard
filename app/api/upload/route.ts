import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    const projectId = formData.get("projectId") as string;

    if (!file || !projectId) {
      return NextResponse.json(
        { error: "File and projectId are required" },
        { status: 400 }
      );
    }

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Store in Supabase Storage (mock for now)
    // const supabase = createServerClient();
    // const { data: uploadData, error: uploadError } = await supabase.storage
    //   .from("change-orders")
    //   .upload(`/${projectId}/${Date.now()}_${file.name}`, buffer);

    // Extract text from PDF (mock for now)
    const rawText = await extractTextFromPDF(buffer);

    // Call AI extraction
    const extractionResponse = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/ai/extract`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rawText, projectId }),
    });

    const extractionData = await extractionResponse.json();

    // Call duplicate check
    const duplicateResponse = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/ai/duplicate-check`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ coId: extractionData.id, projectId }),
    });

    const duplicateData = await duplicateResponse.json();

    // Call price flag
    const priceFlagResponse = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/ai/price-flag`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lineItems: extractionData.lineItems, projectId }),
    });

    const priceFlagData = await priceFlagResponse.json();

    // Save to database (mock for now)
    const changeOrder = {
      ...extractionData,
      pricingFlags: priceFlagData.flags,
      duplicateOf: duplicateData.duplicateOf,
      duplicateConfidence: duplicateData.confidence,
    };

    return NextResponse.json({ success: true, changeOrder });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to process upload" },
      { status: 500 }
    );
  }
}

async function extractTextFromPDF(buffer: Buffer): Promise<string> {
  // Mock PDF extraction - in production use pdf-parse
  return "Change Order CO-047\nAdditional excavation for unforeseen rock\nCost: R234,500\nTime: 14 days\nContract Clause: JBCC 26.1";
}

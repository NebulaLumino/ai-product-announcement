import { NextRequest, NextResponse } from "next/server";
import { generateProductAnnouncement } from "@/lib/deepseek";

export async function POST(req: NextRequest) {
  try {
    const { productName, whatsNew, keyBenefits, targetAudience, launchDate, cta } = await req.json();
    if (!productName) return NextResponse.json({ error: "Product name is required." }, { status: 400 });
    const result = await generateProductAnnouncement({
      productName, whatsNew: whatsNew || "Not specified",
      keyBenefits: keyBenefits || "Not specified",
      targetAudience: targetAudience || "All users",
      launchDate: launchDate || "TBD", cta: cta || "Learn More",
    });
    return NextResponse.json({ result });
  } catch (err: unknown) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Failed" }, { status: 500 });
  }
}

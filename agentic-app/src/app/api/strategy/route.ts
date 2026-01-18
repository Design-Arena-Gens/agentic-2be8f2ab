import { NextResponse } from "next/server";
import { buildStrategy, StrategyInput } from "@/lib/strategy";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<StrategyInput>;
    const strategy = buildStrategy({
      niche: body.niche ?? "",
      audience: body.audience ?? "",
      differentiator: body.differentiator ?? "",
      goal: body.goal ?? "",
      monetization: body.monetization ?? "",
      frequency: body.frequency ?? "",
      tone: body.tone ?? "",
      stage: body.stage ?? "",
    });

    return NextResponse.json(strategy);
  } catch (error) {
    console.error("Failed to build strategy", error);
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}

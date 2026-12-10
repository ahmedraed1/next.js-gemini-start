import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(req: Request) {
  const { input } = (await req.json()) as { input?: string };

  if (!input?.trim()) {
    return NextResponse.json({ error: "Input is required" }, { status: 400 });
  }

  const ai = new GoogleGenAI({});
  const interaction = await ai.interactions.create({
    model: "gemini-3.5-flash-lite",
    input,
  });

  return NextResponse.json({ text: interaction.output_text ?? "" });
}

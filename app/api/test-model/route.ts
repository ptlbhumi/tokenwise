
import { NextRequest, NextResponse } from "next/server";

const modelResponses: Record<string, string> = {
  "gpt-5.2": "Demo response: This model provides a detailed answer with strong reasoning and clear explanations.",
  "gpt-5-mini": "Demo response: This model provides a concise answer with a balance of speed and quality.",
  "gpt-5-nano": "Demo response: This model provides a short answer designed for lightweight tasks."
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
    const model = typeof body.model === "string" ? body.model : "";

    if (!prompt || prompt.length > 10000) {
      return NextResponse.json(
        { error: "Enter a prompt between 1 and 10000 characters." },
        { status: 400 }
      );
    }

    if (!modelResponses[model]) {
      return NextResponse.json(
        { error: "Selected model is not supported." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      model,
      response: `${modelResponses[model]}\n\nYour prompt: ${prompt}\n\nThis is a simulated response for demonstration purposes, not an actual AI model response.`,
      usage: null,
      demo: true
    });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong while testing the model." },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { GROQ_MODEL } from "@/lib/groq";

export async function GET() {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ ok: false, reason: "GROQ_API_KEY not set" });
  }

  // 使っているモデルが今もあるかを聞く（生成しないので、1日の回数を使わない）
  try {
    const res = await fetch(`https://api.groq.com/openai/v1/models/${GROQ_MODEL}`, {
      headers: { "Authorization": `Bearer ${apiKey}` },
    });
    return NextResponse.json({ ok: res.ok, status: res.status, model: GROQ_MODEL });
  } catch {
    return NextResponse.json({ ok: false, reason: "unreachable" });
  }
}

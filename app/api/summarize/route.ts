import { NextRequest, NextResponse } from "next/server";
import { model } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  const { text, format } = await req.json();

  if (!text || !format) {
    return NextResponse.json({ error: "必須項目が不足しています" }, { status: 400 });
  }

  const prompt = `以下の文章を${format}でまとめてください。
重要なポイントを漏らさず、簡潔にまとめてください。

---
${text}
---`;

  const result = await model.generateContent(prompt);
  const summary = result.response.text();

  return NextResponse.json({ content: summary });
}

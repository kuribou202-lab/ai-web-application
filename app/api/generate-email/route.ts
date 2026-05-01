import { NextRequest, NextResponse } from "next/server";
import { model } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  const { recipient, purpose, content, tone } = await req.json();

  if (!recipient || !purpose || !content || !tone) {
    return NextResponse.json({ error: "必須項目が不足しています" }, { status: 400 });
  }

  const prompt = `あなたはビジネスメールの専門家です。
宛先: ${recipient}
目的: ${purpose}
トーン: ${tone}
伝えたい内容: ${content}

件名と本文を含む、自然な日本語のメールを作成してください。
件名は「件名: 〇〇〇」の形式で最初に書いてください。`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  return NextResponse.json({ content: text });
}

import { NextRequest, NextResponse } from "next/server";
import { model } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  const { theme, style, length } = await req.json();

  if (!theme || !style || !length) {
    return NextResponse.json({ error: "必須項目が不足しています" }, { status: 400 });
  }

  const prompt = `あなたはプロのブログライターです。
テーマ: ${theme}
文体: ${style}
目安文字数: ${length}字

上記の条件でブログ記事を書いてください。
見出し（## や ###）や箇条書きを使い、読みやすい構成にしてください。
タイトルも含めてください。`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    return NextResponse.json({ content: text });
  } catch (error) {
    console.error("Gemini generation failed:", error);

    const maybeError = error as { status?: number; message?: string };
    if (maybeError?.status === 429) {
      return NextResponse.json(
        {
          error:
            "現在リクエストが集中しています。数秒待ってからもう一度お試しください。",
        },
        { status: 429 }
      );
    }

    if (maybeError?.status === 400) {
      return NextResponse.json(
        { error: "APIキーが無効です。GEMINI_API_KEY を確認してください。" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "記事生成に失敗しました。時間をおいて再試行してください。" },
      { status: 500 }
    );
  }
}

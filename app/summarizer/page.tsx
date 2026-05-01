"use client";

import { useState } from "react";
import Link from "next/link";
import ResultDisplay from "@/components/ResultDisplay";

export default function SummarizerPage() {
  const [text, setText] = useState("");
  const [format, setFormat] = useState("3行でまとめる");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");

    try {
      const res = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, format }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data.content);
    } catch (err) {
      setError("生成に失敗しました。APIキーを確認してください。");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-700 mb-6 inline-block">
          ← ツール一覧に戻る
        </Link>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl">📝</span>
            <h1 className="text-2xl font-bold text-gray-900">文章要約</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                要約したいテキスト <span className="text-red-500">*</span>
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="ここに要約したい文章を貼り付けてください..."
                rows={8}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none"
                required
              />
              <p className="text-xs text-gray-400 mt-1">{text.length} 文字</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">要約の形式</label>
              <div className="flex flex-col gap-2">
                {["3行でまとめる", "箇条書き5点でまとめる", "詳細に要約する"].map((f) => (
                  <label key={f} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      value={f}
                      checked={format === f}
                      onChange={() => setFormat(f)}
                      className="accent-purple-500"
                    />
                    <span className="text-sm text-gray-700">{f}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300 text-white font-medium py-2.5 rounded-lg transition-colors"
            >
              {loading ? "要約中..." : "要約する"}
            </button>
          </form>

          {error && (
            <p className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
              {error}
            </p>
          )}

          {result && <ResultDisplay content={result} />}
        </div>
      </div>
    </main>
  );
}

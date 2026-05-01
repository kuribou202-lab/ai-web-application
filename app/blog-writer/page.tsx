"use client";

import { useState } from "react";
import Link from "next/link";
import ResultDisplay from "@/components/ResultDisplay";

export default function BlogWriterPage() {
  const [theme, setTheme] = useState("");
  const [style, setStyle] = useState("親しみやすい");
  const [length, setLength] = useState("1000");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");

    try {
      const res = await fetch("/api/generate-blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme, style, length }),
      });
      const raw = await res.text();
      let data: { content?: string; error?: string } = {};
      try {
        data = raw ? (JSON.parse(raw) as { content?: string; error?: string }) : {};
      } catch {
        throw new Error("サーバーから不正なレスポンスが返されました。");
      }
      if (!res.ok) throw new Error(data.error || "記事生成に失敗しました。");
      setResult(data.content ?? "");
    } catch (err) {
      setError(err instanceof Error ? err.message : "生成に失敗しました。");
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
            <span className="text-3xl">✍️</span>
            <h1 className="text-2xl font-bold text-gray-900">ブログ記事生成</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                テーマ <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                placeholder="例: 生成AIの活用方法、健康的な朝食のメリット"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">文体</label>
              <div className="flex gap-3">
                {["親しみやすい", "ビジネス向け", "学術的"].map((s) => (
                  <label key={s} className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      value={s}
                      checked={style === s}
                      onChange={() => setStyle(s)}
                      className="accent-blue-500"
                    />
                    <span className="text-sm text-gray-700">{s}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">文字数目安</label>
              <div className="flex gap-3">
                {[["500", "500字"], ["1000", "1000字"], ["2000", "2000字"]].map(([val, label]) => (
                  <label key={val} className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      value={val}
                      checked={length === val}
                      onChange={() => setLength(val)}
                      className="accent-blue-500"
                    />
                    <span className="text-sm text-gray-700">{label}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-medium py-2.5 rounded-lg transition-colors"
            >
              {loading ? "生成中..." : "記事を生成する"}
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

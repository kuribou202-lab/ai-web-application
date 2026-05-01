"use client";

import { useState } from "react";
import Link from "next/link";
import ResultDisplay from "@/components/ResultDisplay";

export default function EmailWriterPage() {
  const [recipient, setRecipient] = useState("");
  const [purpose, setPurpose] = useState("依頼");
  const [content, setContent] = useState("");
  const [tone, setTone] = useState("丁寧");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");

    try {
      const res = await fetch("/api/generate-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recipient, purpose, content, tone }),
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
            <span className="text-3xl">📧</span>
            <h1 className="text-2xl font-bold text-gray-900">メール文作成</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                宛先 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="例: 取引先の担当者、上司、友人"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-400"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">目的</label>
              <div className="flex flex-wrap gap-3">
                {["依頼", "謝罪", "お礼", "日程調整"].map((p) => (
                  <label key={p} className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      value={p}
                      checked={purpose === p}
                      onChange={() => setPurpose(p)}
                      className="accent-green-500"
                    />
                    <span className="text-sm text-gray-700">{p}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">トーン</label>
              <div className="flex gap-3">
                {["丁寧", "普通", "カジュアル"].map((t) => (
                  <label key={t} className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      value={t}
                      checked={tone === t}
                      onChange={() => setTone(t)}
                      className="accent-green-500"
                    />
                    <span className="text-sm text-gray-700">{t}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                伝えたい内容 <span className="text-red-500">*</span>
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="例: 来週の打ち合わせを水曜の午後に変更したい。理由は社内会議が入ったため。"
                rows={4}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-300 text-white font-medium py-2.5 rounded-lg transition-colors"
            >
              {loading ? "生成中..." : "メールを生成する"}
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

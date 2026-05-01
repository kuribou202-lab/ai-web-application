"use client";

import { useState } from "react";

type Props = {
  content: string;
};

export default function ResultDisplay({ content }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold text-gray-700">生成結果</h2>
        <button
          onClick={handleCopy}
          className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-md transition-colors"
        >
          {copied ? "コピーしました！" : "コピー"}
        </button>
      </div>
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 whitespace-pre-wrap text-gray-800 text-sm leading-relaxed min-h-[200px]">
        {content}
      </div>
    </div>
  );
}

import Link from "next/link";

const tools = [
  {
    href: "/blog-writer",
    title: "ブログ記事生成",
    description: "テーマを入力するだけで、読みやすいブログ記事を自動で執筆します。",
    icon: "✍️",
    color: "bg-blue-50 border-blue-200 hover:border-blue-400",
    iconBg: "bg-blue-100",
  },
  {
    href: "/email-writer",
    title: "メール文作成",
    description: "宛先・目的・内容を入力すると、適切なビジネスメールを生成します。",
    icon: "📧",
    color: "bg-green-50 border-green-200 hover:border-green-400",
    iconBg: "bg-green-100",
  },
  {
    href: "/summarizer",
    title: "文章要約",
    description: "長い文章を貼り付けるだけで、要点をわかりやすくまとめます。",
    icon: "📝",
    color: "bg-purple-50 border-purple-200 hover:border-purple-400",
    iconBg: "bg-purple-100",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">AI ライティングツール</h1>
          <p className="text-gray-500 text-lg">Gemini AIを使った文章作成・要約ツール集</p>
        </div>

        <div className="grid gap-6">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className={`flex items-start gap-4 p-6 rounded-xl border-2 transition-all ${tool.color}`}
            >
              <div className={`text-3xl p-3 rounded-lg ${tool.iconBg} shrink-0`}>
                {tool.icon}
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-1">{tool.title}</h2>
                <p className="text-gray-600">{tool.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

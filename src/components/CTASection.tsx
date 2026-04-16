const LINE_URL = process.env.NEXT_PUBLIC_LINE_URL || "#";
const CALENDAR_URL = process.env.NEXT_PUBLIC_CALENDAR_URL || "#";

export default function CTASection() {
  return (
    <div className="mt-10 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 text-center">
      <h3 className="text-xl font-bold text-gray-900 mb-2">
        MEOスコアを改善しませんか？
      </h3>
      <p className="text-gray-600 mb-6 text-sm">
        AIを活用したMEO対策で、Googleマップからの集客を最大化します。
        <br />
        まずは無料相談からお気軽にどうぞ。
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href={LINE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#06C755] text-white
                     font-bold rounded-xl hover:bg-[#05a849] transition-all hover:-translate-y-0.5
                     shadow-lg shadow-green-500/20"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 5.82 2 10.5c0 2.55 1.33 4.84 3.42 6.4-.13.48-.85 3.07-.88 3.27 0 0-.02.13.05.18.07.05.16.02.16.02.21-.03 2.48-1.64 3.45-2.34.89.18 1.83.27 2.8.27 5.52 0 10-3.82 10-8.5S17.52 2 12 2z" />
          </svg>
          LINE で無料相談
        </a>
        <a
          href={CALENDAR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-800
                     font-bold rounded-xl hover:bg-gray-50 transition-all hover:-translate-y-0.5
                     border-2 border-gray-200 shadow-sm"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
            />
          </svg>
          日程を予約する
        </a>
      </div>
      <p className="mt-4 text-xs text-gray-400">
        株式会社グローバルフォース | AI自動化で経営をサポート
      </p>
    </div>
  );
}

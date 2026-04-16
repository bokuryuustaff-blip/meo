"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import SearchForm from "@/components/SearchForm";
import LoadingDiagnosis from "@/components/LoadingDiagnosis";
import type { PlaceSuggestion } from "@/lib/types";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSelect = async (place: PlaceSuggestion) => {
    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ placeId: place.placeId }),
      });

      if (!res.ok) {
        throw new Error("診断に失敗しました");
      }

      const result = await res.json();
      sessionStorage.setItem("meo-diagnosis", JSON.stringify(result));
      router.push("/result");
    } catch {
      setError("診断の実行に失敗しました。もう一度お試しください。");
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <LoadingDiagnosis />
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col">
      {/* ヒーロー */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        <div className="text-center mb-10">
          <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 text-sm font-medium rounded-full mb-4">
            完全無料 ・ 30秒で完了
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight mb-4">
            あなたの店舗、
            <br />
            <span className="text-blue-600">Googleマップ</span>
            でどう見えていますか？
          </h1>
          <p className="text-gray-500 max-w-lg mx-auto">
            店舗名を入力するだけで、MEO（Googleマップ最適化）の状況を
            100点満点で診断。具体的な改善ポイントがすぐにわかります。
          </p>
        </div>

        <SearchForm onSelect={handleSelect} isLoading={isLoading} />

        {error && (
          <p className="mt-4 text-red-500 text-sm">{error}</p>
        )}

        {/* 信頼性バッジ */}
        <div className="flex flex-wrap justify-center gap-4 mt-10 text-sm text-gray-400">
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            30秒で完了
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
            登録不要
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
            </svg>
            完全無料
          </span>
        </div>
      </div>

      {/* フッター */}
      <footer className="py-6 text-center text-xs text-gray-400 border-t border-gray-100">
        <p>&copy; 2026 株式会社グローバルフォース</p>
      </footer>
    </main>
  );
}

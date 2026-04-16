"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ScoreCard from "@/components/ScoreCard";
import CategoryScore from "@/components/CategoryScore";
import ImprovementTips from "@/components/ImprovementTips";
import CTASection from "@/components/CTASection";
import type { DiagnosisResult } from "@/lib/types";

export default function ResultPage() {
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const router = useRouter();

  useEffect(() => {
    const data = sessionStorage.getItem("meo-diagnosis");
    if (!data) {
      router.push("/");
      return;
    }
    setResult(JSON.parse(data));
  }, [router]);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <main className="min-h-screen pb-16">
      {/* ヘッダー */}
      <header className="bg-white border-b border-gray-100 py-4 px-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <h1 className="font-bold text-gray-900">MEO診断結果</h1>
          <button
            onClick={() => {
              sessionStorage.removeItem("meo-diagnosis");
              router.push("/");
            }}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            もう一度診断する
          </button>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 mt-6">
        {/* スコアカード */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
          <ScoreCard
            score={result.overallScore}
            rank={result.rank}
            storeName={result.storeName}
          />
        </div>

        {/* Googleマップリンク */}
        {result.googleMapsUrl && (
          <div className="mt-4 text-center">
            <a
              href={result.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:underline"
            >
              Googleマップで確認する →
            </a>
          </div>
        )}

        {/* カテゴリ別スコア */}
        <div className="mt-8 grid gap-4">
          <CategoryScore
            title="GBP基本情報"
            icon="📋"
            category={result.categories.basicInfo}
          />
          <CategoryScore
            title="口コミ"
            icon="⭐"
            category={result.categories.reviews}
          />
          <CategoryScore
            title="写真"
            icon="📸"
            category={result.categories.photos}
          />
          <CategoryScore
            title="Webサイト"
            icon="🌐"
            category={result.categories.website}
          />
        </div>

        {/* 改善ポイント */}
        <ImprovementTips improvements={result.improvements} />

        {/* CTA */}
        <CTASection />

        {/* フッター */}
        <div className="mt-10 text-center text-xs text-gray-400">
          <p>診断日: {new Date(result.diagnosedAt).toLocaleDateString("ja-JP")}</p>
          <p className="mt-1">&copy; 2026 株式会社グローバルフォース</p>
        </div>
      </div>
    </main>
  );
}

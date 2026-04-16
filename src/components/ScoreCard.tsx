"use client";

import { useEffect, useState } from "react";
import type { Rank } from "@/lib/types";

interface Props {
  score: number;
  rank: Rank;
  storeName: string;
}

const RANK_CONFIG: Record<Rank, { color: string; bg: string; label: string }> = {
  S: { color: "text-green-600", bg: "bg-green-100", label: "非常に充実" },
  A: { color: "text-blue-600", bg: "bg-blue-100", label: "良好" },
  B: { color: "text-yellow-600", bg: "bg-yellow-100", label: "改善の余地あり" },
  C: { color: "text-red-600", bg: "bg-red-100", label: "要改善" },
};

// スコアに応じた円形ゲージのカラー
function getScoreColor(score: number): string {
  if (score >= 80) return "#16a34a";
  if (score >= 60) return "#2563eb";
  if (score >= 40) return "#ca8a04";
  return "#dc2626";
}

export default function ScoreCard({ score, rank, storeName }: Props) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const config = RANK_CONFIG[rank];
  const strokeColor = getScoreColor(score);

  // カウントアップアニメーション
  useEffect(() => {
    let current = 0;
    const step = Math.max(1, Math.floor(score / 40));
    const timer = setInterval(() => {
      current += step;
      if (current >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
      } else {
        setAnimatedScore(current);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [score]);

  // SVG円形ゲージ
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;

  return (
    <div className="text-center py-8">
      <h2 className="text-lg font-medium text-gray-600 mb-2">{storeName}</h2>
      <div className="text-sm text-gray-400 mb-6">MEO診断スコア</div>

      {/* 円形ゲージ */}
      <div className="relative w-48 h-48 mx-auto mb-6">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="12"
          />
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-100"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-5xl font-bold" style={{ color: strokeColor }}>
            {animatedScore}
          </span>
          <span className="text-gray-400 text-sm">/100点</span>
        </div>
      </div>

      {/* ランクバッジ */}
      <div className="inline-flex items-center gap-2">
        <span
          className={`text-2xl font-bold w-10 h-10 rounded-full flex items-center justify-center ${config.bg} ${config.color}`}
        >
          {rank}
        </span>
        <span className={`text-lg font-medium ${config.color}`}>
          {config.label}
        </span>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";

const STEPS = [
  "基本情報を確認中...",
  "口コミを分析中...",
  "写真を確認中...",
  "Webサイトを分析中...",
];

export default function LoadingDiagnosis() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-md mx-auto py-16 text-center">
      <div className="w-16 h-16 mx-auto mb-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
      <h2 className="text-xl font-bold text-gray-900 mb-6">MEO診断を実行中</h2>
      <div className="space-y-3 text-left">
        {STEPS.map((step, i) => (
          <div key={step} className="flex items-center gap-3">
            {i < currentStep ? (
              <span className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white text-xs shrink-0">
                ✓
              </span>
            ) : i === currentStep ? (
              <span className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center shrink-0">
                <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              </span>
            ) : (
              <span className="w-6 h-6 rounded-full bg-gray-200 shrink-0" />
            )}
            <span
              className={
                i <= currentStep ? "text-gray-900" : "text-gray-400"
              }
            >
              {i < currentStep ? step.replace("...", " ✓") : step}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

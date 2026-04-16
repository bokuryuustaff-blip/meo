import type { ImprovementTip } from "@/lib/types";

interface Props {
  improvements: ImprovementTip[];
}

const PRIORITY_CONFIG = {
  high: { icon: "🔴", label: "最優先", border: "border-l-red-500" },
  medium: { icon: "🟡", label: "推奨", border: "border-l-yellow-500" },
  low: { icon: "🔵", label: "検討", border: "border-l-blue-500" },
};

export default function ImprovementTips({ improvements }: Props) {
  if (improvements.length === 0) return null;

  return (
    <div className="mt-8">
      <h3 className="text-xl font-bold text-gray-900 mb-4">
        改善すべきポイント
      </h3>
      <div className="space-y-4">
        {improvements.map((tip, i) => {
          const config = PRIORITY_CONFIG[tip.priority];
          return (
            <div
              key={i}
              className={`bg-white rounded-xl border border-gray-100 p-5 shadow-sm border-l-4 ${config.border}`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span>{config.icon}</span>
                <span className="text-xs font-medium text-gray-400 uppercase">
                  {config.label}
                </span>
              </div>
              <h4 className="font-bold text-gray-900 mb-1">{tip.title}</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                {tip.description}
              </p>
              <div className="mt-2 text-xs text-gray-400">{tip.impact}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

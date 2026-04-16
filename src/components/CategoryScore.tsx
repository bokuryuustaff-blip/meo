import type { CategoryScore as CategoryScoreType } from "@/lib/types";

interface Props {
  title: string;
  icon: string;
  category: CategoryScoreType;
}

function getBarColor(score: number, max: number): string {
  const ratio = score / max;
  if (ratio >= 0.8) return "bg-green-500";
  if (ratio >= 0.5) return "bg-blue-500";
  if (ratio >= 0.3) return "bg-yellow-500";
  return "bg-red-500";
}

export default function CategoryScore({ title, icon, category }: Props) {
  const percentage = Math.round((category.score / category.max) * 100);
  const barColor = getBarColor(category.score, category.max);

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xl">{icon}</span>
          <h3 className="font-bold text-gray-900">{title}</h3>
        </div>
        <span className="text-lg font-bold text-gray-700">
          {category.score}
          <span className="text-sm text-gray-400 font-normal">
            /{category.max}
          </span>
        </span>
      </div>

      {/* プログレスバー */}
      <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden mb-4">
        <div
          className={`h-full rounded-full transition-all duration-700 ${barColor}`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* チェック項目リスト */}
      <div className="space-y-2">
        {category.details.map((detail) => (
          <div
            key={detail.label}
            className="flex items-center justify-between text-sm"
          >
            <div className="flex items-center gap-2">
              <span
                className={
                  detail.passed ? "text-green-500" : "text-red-400"
                }
              >
                {detail.passed ? "✓" : "✗"}
              </span>
              <span className="text-gray-700">{detail.label}</span>
            </div>
            <span className="text-gray-400">
              {detail.score}/{detail.maxScore}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

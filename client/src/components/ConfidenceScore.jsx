export default function ConfidenceScore({ score, threshold = 75 }) {
  const isLow = score < threshold;
  const colorClass = isLow
    ? 'bg-amber-500'
    : score >= 90
    ? 'bg-emerald-500'
    : 'bg-accent-blue';

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-slate-400">AI Confidence</span>
        <span
          className={`font-semibold ${
            isLow ? 'text-amber-400' : score >= 90 ? 'text-emerald-400' : 'text-accent-blue'
          }`}
        >
          {score}%
        </span>
      </div>
      <div className="h-3 bg-dark-600 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${colorClass}`}
          style={{ width: `${Math.min(score, 100)}%` }}
        />
      </div>
      <div className="h-1 bg-dark-500 rounded-full overflow-hidden relative">
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-slate-400"
          style={{ left: `${threshold}%` }}
          title={`Threshold: ${threshold}%`}
        />
      </div>
    </div>
  );
}

import { AlertCircle } from 'lucide-react';

const levelColors = {
  Low: { bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/50' },
  Medium: { bg: 'bg-amber-500/20', text: 'text-amber-400', border: 'border-amber-500/50' },
  High: { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/50' },
};

export default function FalsePositiveRisk({ risk }) {
  const level = risk?.level || 'Medium';
  const reasons = risk?.reasons || ['Unknown factors'];
  const colors = levelColors[level] || levelColors.Medium;

  return (
    <div className={`rounded-lg border p-4 ${colors.bg} ${colors.border}`}>
      <div className="flex items-center gap-2 mb-2">
        <AlertCircle className={`w-4 h-4 ${colors.text}`} />
        <span className={`font-semibold ${colors.text}`}>
          Risk Level: {level}
        </span>
      </div>
      <p className="text-slate-400 text-sm mb-2">Potential factors:</p>
      <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
        {reasons.map((r, i) => (
          <li key={i}>{r}</li>
        ))}
      </ul>
    </div>
  );
}

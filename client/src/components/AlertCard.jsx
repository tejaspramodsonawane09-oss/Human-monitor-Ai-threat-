import { AlertTriangle, ShieldAlert } from 'lucide-react';

const threatColors = {
  Low: 'text-emerald-400 bg-emerald-500/20',
  Medium: 'text-amber-400 bg-amber-500/20',
  High: 'text-red-400 bg-red-500/20',
};

export default function AlertCard({ alert, isSelected, onClick }) {
  const threatClass = threatColors[alert.threatLevel] || threatColors.Low;

  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 rounded-xl border transition-all ${
        isSelected
          ? 'border-accent-blue bg-accent-blue/10'
          : 'border-dark-600 bg-dark-700 hover:border-dark-500 hover:bg-dark-600'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-mono text-sm text-accent-cyan">{alert.id}</span>
            <span
              className={`px-2 py-0.5 rounded text-xs font-medium ${threatClass}`}
            >
              {alert.threatLevel}
            </span>
          </div>
          <p className="font-medium text-white truncate">{alert.alertType}</p>
          <p className="text-slate-400 text-sm truncate">{alert.location}</p>
          <p className="text-slate-500 text-xs mt-1">
            {new Date(alert.timestamp).toLocaleString()}
          </p>
        </div>
        <div className="flex flex-col items-end shrink-0">
          <div className="flex items-center gap-1">
            {alert.alertType === 'Threat Detection' ? (
              <ShieldAlert className="w-4 h-4 text-amber-400" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-accent-blue" />
            )}
          </div>
          <span
            className={`text-sm font-medium mt-1 ${
              alert.confidenceScore >= 85
                ? 'text-emerald-400'
                : alert.confidenceScore >= 70
                ? 'text-amber-400'
                : 'text-red-400'
            }`}
          >
            {alert.confidenceScore}%
          </span>
        </div>
      </div>
    </button>
  );
}

import { useState, useEffect } from 'react';
import { fetchAuditLog } from '../api';
import { FileCheck, CheckCircle, XCircle, ArrowUpCircle } from 'lucide-react';

const decisionIcons = {
  accept: CheckCircle,
  reject: XCircle,
  escalate: ArrowUpCircle,
};

const decisionColors = {
  accept: 'text-emerald-400 bg-emerald-500/20',
  reject: 'text-red-400 bg-red-500/20',
  escalate: 'text-amber-400 bg-amber-500/20',
};

export default function AuditLogPage() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAuditLog()
      .then(setEntries)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-pulse text-slate-400">Loading audit log...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center text-red-400">
        Failed to load audit log. Make sure the backend is running.
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Accountability & Audit Log</h1>
        <p className="text-slate-400 text-sm mt-1">
          Full traceability of AI outputs and human decisions
        </p>
      </div>

      {entries.length === 0 ? (
        <div className="bg-dark-700 border border-dark-600 rounded-xl p-12 text-center">
          <FileCheck className="w-12 h-12 text-slate-500 mx-auto mb-4" />
          <p className="text-slate-400">No audit entries yet.</p>
          <p className="text-slate-500 text-sm mt-2">
            Decisions made on the AI Alert Dashboard will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-600 text-left text-sm text-slate-400">
                <th className="pb-4 pr-4 font-medium">Timestamp</th>
                <th className="pb-4 pr-4 font-medium">Alert ID</th>
                <th className="pb-4 pr-4 font-medium">Type</th>
                <th className="pb-4 pr-4 font-medium">Location</th>
                <th className="pb-4 pr-4 font-medium">AI Explanation</th>
                <th className="pb-4 pr-4 font-medium">Confidence</th>
                <th className="pb-4 pr-4 font-medium">Decision</th>
                <th className="pb-4 font-medium">Officer ID</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => {
                const Icon = decisionIcons[entry.decision];
                const colorClass = decisionColors[entry.decision];
                return (
                  <tr
                    key={entry.id}
                    className="border-b border-dark-600/50 hover:bg-dark-700/50 transition-colors"
                  >
                    <td className="py-4 pr-4 text-sm text-slate-300 font-mono">
                      {new Date(entry.timestamp).toLocaleString()}
                    </td>
                    <td className="py-4 pr-4 font-mono text-accent-cyan">
                      {entry.alertId}
                    </td>
                    <td className="py-4 pr-4">{entry.alertType}</td>
                    <td className="py-4 pr-4 text-slate-400">{entry.location}</td>
                    <td className="py-4 pr-4 text-slate-300 max-w-xs truncate">
                      {entry.explanation}
                    </td>
                    <td className="py-4 pr-4">{entry.confidenceScore}%</td>
                    <td className="py-4 pr-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${colorClass}`}
                      >
                        <Icon className="w-3 h-3" />
                        {entry.decision}
                      </span>
                    </td>
                    <td className="py-4 font-mono text-sm text-slate-500">
                      {entry.officerId}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

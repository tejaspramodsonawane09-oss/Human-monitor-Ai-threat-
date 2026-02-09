import { useState } from 'react';
import { CheckCircle, XCircle, ArrowUpCircle } from 'lucide-react';
import { submitDecision } from '../api';

export default function DecisionPanel({ alertId, onComplete }) {
  const [loading, setLoading] = useState(null);
  const [showConfirm, setShowConfirm] = useState(null);

  const handleDecision = async (decision) => {
    setShowConfirm(decision);
  };

  const confirmDecision = async () => {
    if (!showConfirm) return;
    setLoading(showConfirm);
    try {
      await submitDecision(alertId, showConfirm);
      setShowConfirm(null);
      onComplete?.();
    } catch (err) {
      console.error(err);
      setLoading(null);
    } finally {
      setLoading(null);
    }
  };

  const cancelConfirm = () => {
    setShowConfirm(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => handleDecision('accept')}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 border border-emerald-500/50 disabled:opacity-50"
        >
          <CheckCircle className="w-5 h-5" />
          Accept Alert
        </button>
        <button
          onClick={() => handleDecision('reject')}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/50 disabled:opacity-50"
        >
          <XCircle className="w-5 h-5" />
          Reject Alert
        </button>
        <button
          onClick={() => handleDecision('escalate')}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 border border-amber-500/50 disabled:opacity-50"
        >
          <ArrowUpCircle className="w-5 h-5" />
          Escalate for Review
        </button>
      </div>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-dark-700 border border-dark-600 rounded-xl p-6 max-w-md w-full shadow-xl animate-slide-up">
            <h4 className="text-lg font-semibold mb-2">Confirm Decision</h4>
            <p className="text-slate-400 text-sm mb-4">
              Are you sure you want to{' '}
              <strong className="text-white">
                {showConfirm === 'accept' && 'accept'}
                {showConfirm === 'reject' && 'reject'}
                {showConfirm === 'escalate' && 'escalate'}
              </strong>{' '}
              alert {alertId}? This will be recorded in the audit log.
            </p>
            <div className="flex gap-3">
              <button
                onClick={confirmDecision}
                disabled={loading}
                className="flex-1 px-4 py-2 rounded-lg bg-accent-blue hover:bg-accent-blue/90 text-white font-medium disabled:opacity-50"
              >
                {loading ? 'Processing...' : 'Confirm'}
              </button>
              <button
                onClick={cancelConfirm}
                disabled={loading}
                className="px-4 py-2 rounded-lg bg-dark-600 hover:bg-dark-500 text-slate-300 font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

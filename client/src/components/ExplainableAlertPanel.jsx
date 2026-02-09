import { X, AlertTriangle } from 'lucide-react';
import ConfidenceScore from './ConfidenceScore';
import VisualEvidence from './VisualEvidence';
import FalsePositiveRisk from './FalsePositiveRisk';
import DecisionPanel from './DecisionPanel';

const CONFIDENCE_THRESHOLD = 75;

export default function ExplainableAlertPanel({
  alert,
  onClose,
  onDecisionComplete,
}) {
  const isLowConfidence = alert.confidenceScore < CONFIDENCE_THRESHOLD;

  return (
    <div className="bg-dark-700 border border-dark-600 rounded-xl overflow-hidden animate-slide-up">
      <div className="flex items-center justify-between p-4 border-b border-dark-600">
        <h2 className="text-lg font-semibold">
          Explainable Alert: {alert.id}
        </h2>
        <button
          onClick={onClose}
          className="p-2 rounded-lg hover:bg-dark-600 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-6 space-y-6 max-h-[calc(100vh-12rem)] overflow-y-auto">
        {/* A) WHY FLAGGED */}
        <section>
          <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Why Flagged
          </h3>
          <p className="text-white bg-dark-600 rounded-lg p-4">
            {alert.explanation}
          </p>
        </section>

        {/* B) CONFIDENCE SCORE */}
        <section>
          <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Confidence Score
          </h3>
          <ConfidenceScore
            score={alert.confidenceScore}
            threshold={CONFIDENCE_THRESHOLD}
          />
          {isLowConfidence && (
            <div className="mt-2 flex items-center gap-2 text-amber-400 text-sm">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>
                Confidence below {CONFIDENCE_THRESHOLD}% — recommend human
                verification before action.
              </span>
            </div>
          )}
        </section>

        {/* C) VISUAL EVIDENCE */}
        <section>
          <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Visual Evidence (Simulated)
          </h3>
          <VisualEvidence boundingBox={alert.boundingBox} />
        </section>

        {/* D) FALSE POSITIVE RISK */}
        <section>
          <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-2">
            False Positive Risk Indicator
          </h3>
          <FalsePositiveRisk risk={alert.falsePositiveRisk} />
        </section>

        {/* E) HUMAN-IN-THE-LOOP DECISION */}
        <section className="pt-4 border-t border-dark-600">
          <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">
            Human Decision Required
          </h3>
          <p className="text-slate-400 text-sm mb-4">
            No alert can be finalized without human action. Choose one:
          </p>
          <DecisionPanel
            alertId={alert.id}
            onComplete={onDecisionComplete}
          />
        </section>
      </div>
    </div>
  );
}

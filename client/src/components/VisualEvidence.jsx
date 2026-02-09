/**
 * Simulated visual evidence display
 * Shows image placeholder with bounding box and heatmap overlay
 */

export default function VisualEvidence({ boundingBox }) {
  const { x = 25, y = 25, width = 30, height = 35 } = boundingBox || {};

  return (
    <div className="relative w-full aspect-video bg-dark-600 rounded-lg overflow-hidden">
      {/* Placeholder "camera" image - simulated with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-500 to-dark-700">
        <div className="absolute inset-0 opacity-30">
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at ${x + width / 2}% ${y + height / 2}%,
                rgba(59, 130, 246, 0.4) 0%,
                rgba(6, 182, 212, 0.2) 30%,
                transparent 70%)`,
            }}
          />
        </div>
      </div>

      {/* Grid overlay to suggest surveillance feed */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px',
        }}
      />

      {/* Bounding box overlay - highlighted area of interest */}
      <div
        className="absolute border-2 border-accent-blue shadow-lg shadow-accent-blue/50 animate-pulse"
        style={{
          left: `${x}%`,
          top: `${y}%`,
          width: `${width}%`,
          height: `${height}%`,
        }}
      >
        <span className="absolute -top-6 left-0 text-xs font-mono text-accent-blue bg-dark-800 px-2 py-1 rounded">
          Detected Region
        </span>
      </div>

      {/* Heatmap simulation - color intensity overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background: `radial-gradient(ellipse ${width * 1.5}% ${height * 1.5}% at ${x + width / 2}% ${y + height / 2}%,
            rgba(239, 68, 68, 0.5) 0%,
            rgba(245, 158, 11, 0.3) 40%,
            transparent 70%)`,
        }}
      />

      {/* Label */}
      <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center">
        <span className="text-xs text-slate-500 font-mono">
          [SIMULATED] Camera feed placeholder
        </span>
        <span className="text-xs text-amber-400/80">Heatmap overlay</span>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { fetchStats } from '../api';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const THREAT_COLORS = ['#10b981', '#f59e0b', '#ef4444'];
const FP_RISK_COLORS = ['#10b981', '#f59e0b', '#ef4444'];
const DECISION_COLORS = ['#10b981', '#ef4444', '#f59e0b'];

export default function TrustDashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStats()
      .then(setStats)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-pulse text-slate-400">Loading stats...</div>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="p-8 text-center text-red-400">
        Failed to load stats. Make sure the backend is running.
      </div>
    );
  }

  const threatData = [
    { name: 'Low', value: stats.byThreatLevel.low, fill: THREAT_COLORS[0] },
    { name: 'Medium', value: stats.byThreatLevel.medium, fill: THREAT_COLORS[1] },
    { name: 'High', value: stats.byThreatLevel.high, fill: THREAT_COLORS[2] },
  ];

  const fpRiskData = [
    { name: 'Low', value: stats.byFalsePositiveRisk.low, fill: FP_RISK_COLORS[0] },
    { name: 'Medium', value: stats.byFalsePositiveRisk.medium, fill: FP_RISK_COLORS[1] },
    { name: 'High', value: stats.byFalsePositiveRisk.high, fill: FP_RISK_COLORS[2] },
  ];

  const decisionData = [
    { name: 'Accepted', value: stats.decisions.accepted, fill: DECISION_COLORS[0] },
    { name: 'Rejected', value: stats.decisions.rejected, fill: DECISION_COLORS[1] },
    { name: 'Escalated', value: stats.decisions.escalated, fill: DECISION_COLORS[2] },
  ];

  const barData = [
    { level: 'Low', threats: stats.byThreatLevel.low, fpRisk: stats.byFalsePositiveRisk.low },
    { level: 'Medium', threats: stats.byThreatLevel.medium, fpRisk: stats.byFalsePositiveRisk.medium },
    { level: 'High', threats: stats.byThreatLevel.high, fpRisk: stats.byFalsePositiveRisk.high },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Trust & Fairness Dashboard</h1>
        <p className="text-slate-400 text-sm mt-1">
          AI alert distribution, risk analysis, and human decision metrics
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Total Alerts"
          value={stats.totalAlerts}
          subtext="AI-generated"
        />
        <StatCard
          label="Avg. Confidence"
          value={`${stats.avgConfidence.toFixed(1)}%`}
          subtext="AI certainty"
        />
        <StatCard
          label="Human Decisions"
          value={
            stats.decisions.accepted +
            stats.decisions.rejected +
            stats.decisions.escalated
          }
          subtext="Recorded in audit"
        />
        <StatCard
          label="Bias Warning"
          value="None"
          subtext="Simulated monitor"
          highlight
        />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <ChartCard title="Threat Level Distribution">
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={threatData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
                nameKey="name"
              >
                {threatData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} stroke="#1a2438" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#151d2e',
                  border: '1px solid #252f42',
                  borderRadius: '8px',
                }}
                formatter={(value) => [value, 'Count']}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Human Decisions (Accepted / Rejected / Escalated)">
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={decisionData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
                nameKey="name"
              >
                {decisionData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} stroke="#1a2438" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#151d2e',
                  border: '1px solid #252f42',
                  borderRadius: '8px',
                }}
                formatter={(value) => [value, 'Count']}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <ChartCard title="False Positive Risk Distribution">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
              <XAxis dataKey="level" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#151d2e',
                  border: '1px solid #252f42',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="fpRisk" name="False Positive Risk" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Alerts by Threat Level">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
              <XAxis dataKey="level" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#151d2e',
                  border: '1px solid #252f42',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="threats" name="Threat Level" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}

function StatCard({ label, value, subtext, highlight }) {
  return (
    <div
      className={`rounded-xl p-4 border ${
        highlight
          ? 'border-amber-500/50 bg-amber-500/5'
          : 'border-dark-600 bg-dark-700'
      }`}
    >
      <p className="text-slate-400 text-sm">{label}</p>
      <p className={`text-xl font-bold mt-1 ${highlight ? 'text-amber-400' : 'text-white'}`}>
        {value}
      </p>
      <p className="text-slate-500 text-xs mt-1">{subtext}</p>
    </div>
  );
}

function ChartCard({ title, children }) {
  return (
    <div className="bg-dark-700 border border-dark-600 rounded-xl p-6">
      <h3 className="text-sm font-semibold text-slate-300 mb-4">{title}</h3>
      {children}
    </div>
  );
}

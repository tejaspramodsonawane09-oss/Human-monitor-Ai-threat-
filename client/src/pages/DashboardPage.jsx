import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchAlerts, fetchAlertById } from '../api';
import AlertCard from '../components/AlertCard';
import ExplainableAlertPanel from '../components/ExplainableAlertPanel';

export default function DashboardPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [alerts, setAlerts] = useState([]);
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAlerts()
      .then(setAlerts)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (id) {
      fetchAlertById(id)
        .then(setSelectedAlert)
        .catch(() => setSelectedAlert(null));
    } else {
      setSelectedAlert(null);
    }
  }, [id]);

  const handleSelectAlert = (alert) => {
    navigate(`/dashboard/alert/${alert.id}`);
  };

  const handleClosePanel = () => {
    navigate('/dashboard');
    setSelectedAlert(null);
  };

  const handleDecisionComplete = () => {
    handleClosePanel();
    fetchAlerts().then(setAlerts);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-pulse text-slate-400">Loading alerts...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center text-red-400">
        Failed to load alerts. Make sure the backend server is running.
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">AI Alert Dashboard</h1>
          <p className="text-slate-400 text-sm mt-1">
            Review AI-generated alerts. Click any alert for full explanation.
          </p>
        </div>
      </div>

      <div className={`grid gap-6 ${selectedAlert ? 'lg:grid-cols-3' : ''}`}>
        <div className={selectedAlert ? 'lg:col-span-1' : ''}>
          <div className="space-y-3">
            {alerts.map((alert) => (
              <AlertCard
                key={alert.id}
                alert={alert}
                isSelected={selectedAlert?.id === alert.id}
                onClick={() => handleSelectAlert(alert)}
              />
            ))}
          </div>
        </div>

        {selectedAlert && (
          <div className="lg:col-span-2 animate-fade-in">
            <ExplainableAlertPanel
              alert={selectedAlert}
              onClose={handleClosePanel}
              onDecisionComplete={handleDecisionComplete}
            />
          </div>
        )}
      </div>
    </div>
  );
}

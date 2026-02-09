import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import AuditLogPage from './pages/AuditLogPage';
import TrustDashboardPage from './pages/TrustDashboardPage';
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/" element={<Layout />}>
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="dashboard/alert/:id" element={<DashboardPage />} />
        <Route path="audit" element={<AuditLogPage />} />
        <Route path="trust" element={<TrustDashboardPage />} />
      </Route>
    </Routes>
  );
}

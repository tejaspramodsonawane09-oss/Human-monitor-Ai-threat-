import { Link, useLocation } from 'react-router-dom';
import { Shield, LayoutDashboard, FileCheck, BarChart3, Home } from 'lucide-react';

const navItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/dashboard', label: 'AI Alerts', icon: LayoutDashboard },
  { path: '/audit', label: 'Audit Log', icon: FileCheck },
  { path: '/trust', label: 'Trust & Fairness', icon: BarChart3 },
];

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-800/95 backdrop-blur border-b border-dark-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/dashboard"
            className="flex items-center gap-2 text-accent-blue hover:text-accent-cyan transition-colors"
          >
            <Shield className="w-6 h-6" />
            <span className="font-semibold text-lg">Explain-Alert AI</span>
          </Link>

          <div className="flex items-center gap-1">
            {navItems.map(({ path, label, icon: Icon }) => {
              const isActive = path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);
              return (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-accent-blue/20 text-accent-blue'
                      : 'text-slate-400 hover:text-white hover:bg-dark-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}

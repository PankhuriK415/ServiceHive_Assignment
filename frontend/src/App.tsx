import React from 'react';
import { AuthProvider, useAuth } from './features/auth/AuthContext';
import { AuthPage } from './features/auth/AuthPage';
import { LeadsDashboard } from './features/leads/LeadsDashboard';
import { Loader2, Shield } from 'lucide-react';

const DashboardSwitch: React.FC = () => {
  const { user, loading } = useAuth();

  // Premium loading screen while verifying session integrity
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center space-y-4">
        <div className="relative flex items-center justify-center">
          {/* Glowing pulse ring */}
          <div className="absolute h-16 w-16 bg-primary-500/20 rounded-full blur-[10px] animate-ping" />
          
          <div className="relative h-12 w-12 rounded-xl bg-gradient-to-tr from-primary-500 to-indigo-500 flex items-center justify-center shadow-lg">
            <Shield className="h-6 w-6 text-white" />
          </div>
        </div>
        <div className="flex items-center gap-2 text-slate-300 font-medium text-sm">
          <Loader2 className="h-4 w-4 animate-spin text-primary-500" />
          <span>Verifying secure workspace parameters...</span>
        </div>
      </div>
    );
  }

  // Soft switch based on authentication session
  return user ? <LeadsDashboard /> : <AuthPage />;
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <DashboardSwitch />
    </AuthProvider>
  );
};

export default App;

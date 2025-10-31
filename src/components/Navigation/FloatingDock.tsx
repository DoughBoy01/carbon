import { Home, LayoutDashboard, Settings, HelpCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export function FloatingDock() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-2 p-2 bg-white/80 backdrop-blur-lg rounded-full shadow-lg border border-gray-200/50">
        <button
          onClick={() => navigate('/')}
          className="p-3 text-gray-700 hover:text-gray-900 hover:bg-gray-100/80 rounded-full transition-all duration-200"
        >
          <Home className="w-6 h-6" />
          <span className="sr-only">Home</span>
        </button>

        {user && (
          <button
            onClick={() => navigate('/dashboard')}
            className="p-3 text-gray-700 hover:text-gray-900 hover:bg-gray-100/80 rounded-full transition-all duration-200"
          >
            <LayoutDashboard className="w-6 h-6" />
            <span className="sr-only">Dashboard</span>
          </button>
        )}

        <button
          onClick={() => navigate('/settings')}
          className="p-3 text-gray-700 hover:text-gray-900 hover:bg-gray-100/80 rounded-full transition-all duration-200"
        >
          <Settings className="w-6 h-6" />
          <span className="sr-only">Settings</span>
        </button>

        <button
          onClick={() => navigate('/help')}
          className="p-3 text-gray-700 hover:text-gray-900 hover:bg-gray-100/80 rounded-full transition-all duration-200"
        >
          <HelpCircle className="w-6 h-6" />
          <span className="sr-only">Help</span>
        </button>
      </div>
    </div>
  );
}
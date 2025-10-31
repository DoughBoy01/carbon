import React, { useState } from 'react';
import { BarChart3, Settings, Users, Building2, TreePine, UserCircle, LogOut } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { AuthModal } from './AuthModal';

export function Navbar() {
  const { user, signOut } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  return (
    <>
      <nav className="fixed left-0 top-0 h-screen w-64 bg-gray-900 text-white p-4">
        <div className="flex items-center space-x-2 mb-8">
          <TreePine className="h-8 w-8 text-green-400" />
          <span className="text-xl font-bold">CarbonTrack</span>
        </div>
        
        <div className="space-y-2">
          {[
            { icon: <BarChart3 className="h-5 w-5" />, label: 'Dashboard' },
            { icon: <Building2 className="h-5 w-5" />, label: 'Emissions' },
            { icon: <Users className="h-5 w-5" />, label: 'Team' },
            { icon: <Settings className="h-5 w-5" />, label: 'Settings' },
          ].map(item => (
            <button
              key={item.label}
              className="flex items-center space-x-3 w-full px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors"
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          {user ? (
            <div className="space-y-2">
              <div className="flex items-center space-x-3 px-4 py-3 rounded-lg bg-gray-800">
                <UserCircle className="h-5 w-5 text-green-400" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {user.displayName || 'User'}
                  </p>
                  <p className="text-xs text-gray-400 truncate">
                    {user.email}
                  </p>
                </div>
              </div>
              <button
                onClick={() => signOut()}
                className="flex items-center space-x-3 w-full px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors text-red-400 hover:text-red-300"
              >
                <LogOut className="h-5 w-5" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="flex items-center justify-center space-x-2 w-full px-4 py-3 rounded-lg bg-green-600 hover:bg-green-700 transition-colors"
            >
              <UserCircle className="h-5 w-5" />
              <span>Sign In</span>
            </button>
          )}
        </div>
      </nav>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </>
  );
}
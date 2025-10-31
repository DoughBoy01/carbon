import React from 'react';
import { useEmissions } from '../hooks/useEmissions';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export function EmissionsChart() {
  const { emissions, loading } = useEmissions();
  const { user } = useAuth();
  
  if (loading) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 text-green-500 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="h-64 flex items-center justify-center text-gray-500">
          Sign in to view your emissions data
        </div>
      </div>
    );
  }

  const maxEmission = Math.max(...emissions.map(d => d.emissions));
  
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold mb-4">Emissions Trend</h3>
      <div className="relative h-64">
        <div className="absolute bottom-0 left-0 right-0 h-[calc(100%-24px)]">
          {emissions.map((data, i) => (
            <div
              key={data.month}
              className="absolute bottom-0 w-8 bg-green-500 rounded-t transition-all duration-300 hover:bg-green-600"
              style={{
                height: `${maxEmission ? (data.emissions / maxEmission) * 100 : 0}%`,
                left: `${(i * 100) / (emissions.length - 1)}%`,
                transform: 'translateX(-50%)',
              }}
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-sm text-gray-600">
                {data.emissions}
              </div>
            </div>
          ))}
        </div>
        <div className="absolute bottom-0 left-0 right-0 flex justify-between">
          {emissions.map(data => (
            <div key={data.month} className="text-sm text-gray-500">{data.month}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
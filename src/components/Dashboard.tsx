import React from 'react';
import { Activity, Building2, TreePine, Users } from 'lucide-react';
import { Navbar } from './Navbar';
import { DashboardCard } from './DashboardCard';
import { EmissionsChart } from './EmissionsChart';
import { OffsetProjects } from './OffsetProjects';
import { EmissionsCalculator } from './EmissionsCalculator';

export function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Carbon Dashboard</h1>
            <p className="text-gray-500 mt-2">
              Monitor and manage your organization's carbon footprint
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <DashboardCard
              title="Total Emissions"
              value="2,543 tCO₂e"
              icon={<Activity className="h-5 w-5" />}
              trend={{ value: 12, isPositive: true }}
            />
            <DashboardCard
              title="Scope 1 Emissions"
              value="856 tCO₂e"
              icon={<Building2 className="h-5 w-5" />}
              trend={{ value: 8, isPositive: true }}
            />
            <DashboardCard
              title="Carbon Offsets"
              value="1,200 tCO₂e"
              icon={<TreePine className="h-5 w-5" />}
              trend={{ value: 5, isPositive: false }}
            />
            <DashboardCard
              title="Active Users"
              value="142"
              icon={<Users className="h-5 w-5" />}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 mb-8">
            <EmissionsCalculator />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <EmissionsChart />
            <OffsetProjects />
          </div>
        </div>
      </main>
    </div>
  );
}
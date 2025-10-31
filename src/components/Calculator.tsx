import React from 'react';
import { Flame } from 'lucide-react';
import { BioenergyCalculator } from './BioenergyCalculator';

export function Calculator() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-lg font-semibold flex items-center">
          <Flame className="h-5 w-5 text-green-500 mr-2" />
          Bioenergy Emissions Calculator
        </h3>
      </div>
      
      <div className="p-6">
        <BioenergyCalculator />
      </div>
    </div>
  );
}
import React, { useState } from 'react';
import { Calculator, ArrowRight, Loader2 } from 'lucide-react';
import { useEmissionsFactors, EmissionFactor } from '../hooks/useEmissionsFactors';
import { ScopeCalculator } from './ScopeCalculator';

export function EmissionsCalculator() {
  const { factors, loading, error, getFactorsByScope } = useEmissionsFactors();
  const [activeScope, setActiveScope] = useState<'1' | '2' | '3'>('1');
  const [calculations, setCalculations] = useState<{
    scope1: number;
    scope2: number;
    scope3: number;
  }>({ scope1: 0, scope2: 0, scope3: 0 });

  const handleScopeCalculation = (scope: '1' | '2' | '3', total: number) => {
    setCalculations(prev => ({
      ...prev,
      [`scope${scope}`]: total
    }));
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 text-green-500 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  const totalEmissions = calculations.scope1 + calculations.scope2 + calculations.scope3;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-lg font-semibold flex items-center">
          <Calculator className="h-5 w-5 text-green-500 mr-2" />
          GHG Emissions Calculator
        </h3>
      </div>

      <div className="p-6">
        <div className="flex space-x-4 mb-6">
          {(['1', '2', '3'] as const).map((scope) => (
            <button
              key={scope}
              onClick={() => setActiveScope(scope)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeScope === scope
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Scope {scope}
            </button>
          ))}
        </div>

        <ScopeCalculator
          scope={activeScope}
          factors={getFactorsByScope(activeScope)}
          onCalculate={(total) => handleScopeCalculation(activeScope, total)}
        />

        <div className="mt-8 p-6 bg-gray-50 rounded-lg">
          <h4 className="text-lg font-semibold mb-4">Total Emissions Summary</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.entries(calculations).map(([scope, value]) => (
              <div key={scope} className="bg-white p-4 rounded-lg shadow-sm">
                <p className="text-sm text-gray-500 mb-1">
                  Scope {scope.charAt(scope.length - 1)}
                </p>
                <p className="text-2xl font-bold">
                  {value.toFixed(2)} <span className="text-sm">tCO₂e</span>
                </p>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-lg font-semibold">Total GHG Emissions</p>
              <p className="text-2xl font-bold text-green-600">
                {totalEmissions.toFixed(2)} <span className="text-sm">tCO₂e</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { useCalculator } from '../hooks/useCalculator';

export function BioenergyCalculator() {
  const { factors, loading } = useCalculator();
  const [level2, setLevel2] = useState('');
  const [level3, setLevel3] = useState('');
  const [level4, setLevel4] = useState('');
  const [quantity, setQuantity] = useState('');
  const [result, setResult] = useState<number | null>(null);

  // Filter only bioenergy factors
  const bioenergyFactors = factors.filter(f => f.Level1 === 'Bioenergy');

  // Get unique values for each level
  const level2Options = [...new Set(bioenergyFactors.map(f => f.Level2).filter(Boolean))];
  const level3Options = [...new Set(bioenergyFactors
    .filter(f => f.Level2 === level2)
    .map(f => f.Level3)
    .filter(Boolean))];
  const level4Options = [...new Set(bioenergyFactors
    .filter(f => f.Level2 === level2 && f.Level3 === level3)
    .map(f => f.Level4)
    .filter(Boolean))];

  // Get selected factor
  const selectedFactor = bioenergyFactors.find(f => 
    f.Level2 === level2 &&
    f.Level3 === level3 &&
    f.Level4 === level4
  );

  const handleCalculate = () => {
    if (selectedFactor && quantity) {
      const emissions = Number(quantity) * selectedFactor.GHGConversionFactor2023;
      setResult(emissions);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 text-green-500 animate-spin" />
      </div>
    );
  }

  if (bioenergyFactors.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        No bioenergy conversion factors available
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Fuel Type
          </label>
          <select
            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
            value={level2}
            onChange={(e) => {
              setLevel2(e.target.value);
              setLevel3('');
              setLevel4('');
              setResult(null);
            }}
          >
            <option value="">Select fuel type</option>
            {level2Options.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>

        {level2 && level3Options.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Source
            </label>
            <select
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
              value={level3}
              onChange={(e) => {
                setLevel3(e.target.value);
                setLevel4('');
                setResult(null);
              }}
            >
              <option value="">Select source</option>
              {level3Options.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
        )}

        {level3 && level4Options.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Specification
            </label>
            <select
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
              value={level4}
              onChange={(e) => {
                setLevel4(e.target.value);
                setResult(null);
              }}
            >
              <option value="">Select specification</option>
              {level4Options.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
        )}

        {selectedFactor && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Quantity ({selectedFactor.UOMValue})
            </label>
            <input
              type="number"
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
              value={quantity}
              onChange={(e) => {
                setQuantity(e.target.value);
                setResult(null);
              }}
              placeholder={`Enter amount in ${selectedFactor.UOMValue}`}
            />
            <p className="mt-1 text-sm text-gray-500">{selectedFactor.Description}</p>
          </div>
        )}

        {selectedFactor && quantity && (
          <button
            onClick={handleCalculate}
            className="w-full bg-green-500 text-white rounded-lg py-3 font-medium hover:bg-green-600 transition-colors"
          >
            Calculate Emissions
          </button>
        )}

        {result !== null && (
          <div className="bg-gray-50 rounded-lg p-6 text-center">
            <h4 className="text-sm font-medium text-gray-600 mb-2">
              Estimated CO₂ Emissions
            </h4>
            <p className="text-3xl font-bold text-gray-900">
              {result.toFixed(2)} <span className="text-xl">kg CO₂e</span>
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Based on {quantity} {selectedFactor?.UOMValue} of {selectedFactor?.Description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import { ConversionFactor } from '../hooks/useCalculator';

interface EmissionCalculatorCardProps {
  category: string;
  factors: ConversionFactor[];
}

export function EmissionCalculatorCard({ category, factors }: EmissionCalculatorCardProps) {
  const [level2, setLevel2] = useState('');
  const [level3, setLevel3] = useState('');
  const [level4, setLevel4] = useState('');
  const [quantity, setQuantity] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const [selectedFactor, setSelectedFactor] = useState<ConversionFactor | null>(null);

  // Get unique values for each level based on previous selections
  const level2Options = [...new Set(factors
    .filter(f => f.Level1 === category)
    .map(f => f.Level2)
    .filter(Boolean))];

  const level3Options = [...new Set(factors
    .filter(f => f.Level1 === category && f.Level2 === level2)
    .map(f => f.Level3)
    .filter(Boolean))];

  const level4Options = [...new Set(factors
    .filter(f => f.Level1 === category && f.Level2 === level2 && f.Level3 === level3)
    .map(f => f.Level4)
    .filter(Boolean))];

  useEffect(() => {
    const factor = factors.find(f => 
      f.Level1 === category &&
      f.Level2 === level2 &&
      f.Level3 === level3 &&
      f.Level4 === level4
    );
    setSelectedFactor(factor || null);
  }, [category, level2, level3, level4, factors]);

  const handleCalculate = () => {
    if (selectedFactor && quantity) {
      const emissions = Number(quantity) * selectedFactor.GHGConversionFactor2023;
      setResult(emissions);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <h4 className="text-lg font-semibold mb-4">{category}</h4>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Type
          </label>
          <select
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
            value={level2}
            onChange={(e) => {
              setLevel2(e.target.value);
              setLevel3('');
              setLevel4('');
              setResult(null);
            }}
          >
            <option value="">Select type</option>
            {level2Options.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>

        {level2 && level3Options.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
              value={level3}
              onChange={(e) => {
                setLevel3(e.target.value);
                setLevel4('');
                setResult(null);
              }}
            >
              <option value="">Select category</option>
              {level3Options.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
        )}

        {level3 && level4Options.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Subcategory
            </label>
            <select
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
              value={level4}
              onChange={(e) => {
                setLevel4(e.target.value);
                setResult(null);
              }}
            >
              <option value="">Select subcategory</option>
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
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
              value={quantity}
              onChange={(e) => {
                setQuantity(e.target.value);
                setResult(null);
              }}
              placeholder={`Enter ${selectedFactor.UOMValue}`}
            />
            <p className="mt-1 text-sm text-gray-500">{selectedFactor.Description}</p>
          </div>
        )}

        {selectedFactor && quantity && (
          <button
            onClick={handleCalculate}
            className="w-full bg-green-500 text-white rounded-md py-2 hover:bg-green-600 transition-colors"
          >
            Calculate Emissions
          </button>
        )}

        {result !== null && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600">Estimated Emissions:</p>
            <p className="text-2xl font-bold text-gray-900">
              {result.toFixed(2)} kg CO₂e
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
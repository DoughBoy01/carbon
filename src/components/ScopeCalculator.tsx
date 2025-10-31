import React, { useState, useEffect } from 'react';
import { EmissionFactor } from '../hooks/useEmissionsFactors';
import { Loader2 } from 'lucide-react';

interface ScopeCalculatorProps {
  scope: '1' | '2' | '3';
  factors: EmissionFactor[];
  onCalculate: (total: number) => void;
}

interface Calculation {
  factorUid: string;
  quantity: number;
  result: number;
}

export function ScopeCalculator({ scope, factors, onCalculate }: ScopeCalculatorProps) {
  const [calculations, setCalculations] = useState<Calculation[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('');
  const [selectedActivity, setSelectedActivity] = useState<string>('');
  const [quantity, setQuantity] = useState<string>('');

  const categories = [...new Set(factors.map(f => f.category))].sort();
  const subcategories = [...new Set(factors
    .filter(f => f.category === selectedCategory)
    .map(f => f.subcategory))].sort();
  const activities = [...new Set(factors
    .filter(f => f.category === selectedCategory && f.subcategory === selectedSubcategory)
    .map(f => f.activity))].sort();

  const selectedFactor = factors.find(f => 
    f.category === selectedCategory &&
    f.subcategory === selectedSubcategory &&
    f.activity === selectedActivity
  );

  useEffect(() => {
    const total = calculations.reduce((sum, calc) => sum + calc.result, 0);
    onCalculate(total);
  }, [calculations, onCalculate]);

  const handleAddCalculation = () => {
    if (selectedFactor && quantity) {
      const result = selectedFactor.factor * Number(quantity);
      setCalculations(prev => [...prev, {
        factorUid: selectedFactor.uid,
        quantity: Number(quantity),
        result
      }]);
      
      // Reset form
      setSelectedActivity('');
      setQuantity('');
    }
  };

  const handleRemoveCalculation = (index: number) => {
    setCalculations(prev => prev.filter((_, i) => i !== index));
  };

  if (factors.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 text-green-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category
          </label>
          <select
            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setSelectedSubcategory('');
              setSelectedActivity('');
            }}
          >
            <option value="">Select category</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        {selectedCategory && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Subcategory
            </label>
            <select
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
              value={selectedSubcategory}
              onChange={(e) => {
                setSelectedSubcategory(e.target.value);
                setSelectedActivity('');
              }}
            >
              <option value="">Select subcategory</option>
              {subcategories.map(subcategory => (
                <option key={subcategory} value={subcategory}>{subcategory}</option>
              ))}
            </select>
          </div>
        )}

        {selectedSubcategory && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Activity
            </label>
            <select
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
              value={selectedActivity}
              onChange={(e) => setSelectedActivity(e.target.value)}
            >
              <option value="">Select activity</option>
              {activities.map(activity => (
                <option key={activity} value={activity}>{activity}</option>
              ))}
            </select>
          </div>
        )}

        {selectedFactor && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Quantity ({selectedFactor.unit})
            </label>
            <div className="flex space-x-2">
              <input
                type="number"
                className="flex-1 rounded-lg border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder={`Enter ${selectedFactor.unit}`}
              />
              <button
                onClick={handleAddCalculation}
                disabled={!quantity}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add
              </button>
            </div>
          </div>
        )}
      </div>

      {calculations.length > 0 && (
        <div className="mt-6">
          <h4 className="text-lg font-semibold mb-4">Calculations for Scope {scope}</h4>
          <div className="space-y-4">
            {calculations.map((calc, index) => {
              const factor = factors.find(f => f.uid === calc.factorUid);
              if (!factor) return null;

              return (
                <div key={index} className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                  <div>
                    <p className="font-medium">{factor.activity}</p>
                    <p className="text-sm text-gray-500">
                      {calc.quantity} {factor.unit} × {factor.factor} = {calc.result.toFixed(2)} tCO₂e
                    </p>
                  </div>
                  <button
                    onClick={() => handleRemoveCalculation(index)}
                    className="text-red-500 hover:text-red-600"
                  >
                    Remove
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
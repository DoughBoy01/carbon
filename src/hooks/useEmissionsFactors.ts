import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export interface EmissionFactor {
  uid: string;
  scope: '1' | '2' | '3';
  category: string;
  subcategory: string;
  activity: string;
  unit: string;
  factor: number;
}

export function useEmissionsFactors() {
  const [factors, setFactors] = useState<EmissionFactor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchFactors() {
      try {
        const { data, error: fetchError } = await supabase
          .from('beis_factors')
          .select('uid, "Scope", category, subcategory, activity, unit, conversion_factor, description')
          .order('Scope', { ascending: true })
          .order('category', { ascending: true });

        if (fetchError) throw fetchError;
        
        if (data) {
          const formattedFactors = data.map(factor => ({
            uid: factor.uid,
            scope: factor.Scope as '1' | '2' | '3',
            category: factor.category,
            subcategory: factor.subcategory,
            activity: factor.activity,
            unit: factor.unit,
            factor: factor.conversion_factor
          }));
          setFactors(formattedFactors);
        }
      } catch (err) {
        console.error('Error fetching emission factors:', err);
        setError('Failed to load emission factors');
      } finally {
        setLoading(false);
      }
    }

    fetchFactors();
  }, []);

  const getFactorsByScope = (scope: '1' | '2' | '3') => {
    return factors.filter(f => f.scope === scope);
  };

  const calculateEmissions = (factor: EmissionFactor, quantity: number): number => {
    return quantity * factor.factor;
  };

  return { factors, loading, error, getFactorsByScope, calculateEmissions };
}
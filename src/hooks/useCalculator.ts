import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { Tables } from '../lib/supabase';

export type ConversionFactor = Tables['conversion_factors'];

export function useCalculator() {
  const [factors, setFactors] = useState<ConversionFactor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchFactors() {
      try {
        const { data, error: fetchError } = await supabase
          .from('conversion_factors')
          .select('*')
          .order('level1', { ascending: true });

        if (fetchError) throw fetchError;
        
        if (data) {
          setFactors(data);
        }
      } catch (err) {
        console.error('Error fetching factors:', err);
        setError('Failed to load conversion factors');
      } finally {
        setLoading(false);
      }
    }

    fetchFactors();
  }, []);

  const calculateEmissions = (factor: ConversionFactor, quantity: number): number => {
    return quantity * factor.conversion_factor;
  };

  return { factors, loading, error, calculateEmissions };
}
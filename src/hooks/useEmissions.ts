import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './useAuth';
import type { Tables } from '../lib/supabase';

export interface EmissionData {
  month: string;
  emissions: number;
}

const defaultEmissions = [
  { month: 'Jan', emissions: 0 },
  { month: 'Feb', emissions: 0 },
  { month: 'Mar', emissions: 0 },
  { month: 'Apr', emissions: 0 },
  { month: 'May', emissions: 0 },
  { month: 'Jun', emissions: 0 }
];

export function useEmissions() {
  const [emissions, setEmissions] = useState<EmissionData[]>(defaultEmissions);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    async function fetchEmissions() {
      if (!user) {
        setEmissions(defaultEmissions);
        setLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from('emissions')
          .select('month, value')
          .eq('user_id', user.id)
          .order('timestamp', { ascending: false })
          .limit(6);

        if (error) throw error;

        if (data && data.length > 0) {
          const emissionsData = data.map(item => ({
            month: item.month,
            emissions: item.value
          })).reverse();
          setEmissions(emissionsData);
        }
      } catch (err) {
        console.error('Error fetching emissions:', err);
        setEmissions(defaultEmissions);
      } finally {
        setLoading(false);
      }
    }

    fetchEmissions();
  }, [user]);

  const addEmission = async (month: string, value: number) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('emissions')
        .insert([
          {
            user_id: user.id,
            month,
            value,
            timestamp: new Date().toISOString()
          }
        ]);

      if (error) throw error;
    } catch (err) {
      console.error('Error adding emission:', err);
      throw err;
    }
  };

  return { emissions, loading, addEmission };
}
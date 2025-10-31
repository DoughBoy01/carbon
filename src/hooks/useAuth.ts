import { useState, useEffect } from 'react';
import { AuthError, User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import toast from 'react-hot-toast';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const getErrorMessage = (error: AuthError) => {
    switch (error.message) {
      case 'Invalid login credentials':
        return 'Invalid email or password. Please try again.';
      case 'User already registered':
        return 'An account with this email already exists.';
      case 'Password should be at least 6 characters':
        return 'Password must be at least 6 characters.';
      default:
        return error.message || 'An error occurred. Please try again.';
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      setError(null);
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password
      });

      if (signInError) {
        throw signInError;
      }

      toast.success('Successfully signed in!');
    } catch (err) {
      const authError = err as AuthError;
      const errorMessage = getErrorMessage(authError);
      setError(errorMessage);
      toast.error(errorMessage);
      console.error('Sign in error:', err);
    }
  };

  const register = async (email: string, password: string, metadata: { company_name: string }) => {
    try {
      setError(null);
      const { error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: metadata,
          emailRedirectTo: `${window.location.origin}/auth/callback`
        }
      });

      if (signUpError) {
        throw signUpError;
      }

      toast.success('Please check your email to verify your account.');
    } catch (err) {
      const authError = err as AuthError;
      const errorMessage = getErrorMessage(authError);
      setError(errorMessage);
      toast.error(errorMessage);
      console.error('Registration error:', err);
    }
  };

  const signOut = async () => {
    try {
      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) {
        throw signOutError;
      }
      toast.success('Successfully signed out!');
    } catch (err) {
      console.error('Sign out error:', err);
      toast.error('Error signing out. Please try again.');
    }
  };

  return { user, loading, error, signIn, signOut, register };
}
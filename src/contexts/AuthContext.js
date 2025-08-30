import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth muss innerhalb eines AuthProviders verwendet werden');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          setUser(session.user);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('Auth check error:', error);
      } finally {
        setLoading(false);
      }
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN' && session) {
          setUser(session.user);
          setIsAuthenticated(true);
        } else if (event === 'SIGNED_OUT') {
          setUser(null);
          setIsAuthenticated(false);
        }
        setLoading(false);
      }
    );

    checkAuth();

    return () => subscription.unsubscribe();
  }, []);

  const signUpWithEmail = async (email, password, username) => {
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { username }
        }
      });

      if (error) throw error;

      return { success: true, message: 'Registrierung erfolgreich! Bitte bestätigen Sie Ihre E-Mail-Adresse.' };
    } catch (error) {
      return { success: false, error: error.message || 'Registrierung fehlgeschlagen' };
    }
  };

  const signUpWithUsername = async (username, password) => {
    try {
      const tempEmail = `${username}@premiumtoolz.local`;
      const { error } = await supabase.auth.signUp({
        email: tempEmail,
        password,
        options: { data: { username } }
      });

      if (error) throw error;

      return { success: true, message: 'Registrierung erfolgreich!' };
    } catch (error) {
      return { success: false, error: error.message || 'Registrierung fehlgeschlagen' };
    }
  };

  const signUpWithPhone = async (phoneNumber, password) => {
    try {
      const { error } = await supabase.auth.signUp({
        phone: `+49${phoneNumber}`,
        password,
        options: { data: { phone: phoneNumber } }
      });

      if (error) throw error;

      return { success: true, message: 'Registrierung erfolgreich! Bitte bestätigen Sie Ihre Handynummer.' };
    } catch (error) {
      return { success: false, error: error.message || 'Registrierung fehlgeschlagen' };
    }
  };

  const signInWithEmail = async (email, password) => {
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message || 'Login fehlgeschlagen' };
    }
  };

  const signInWithUsername = async (username, password) => {
    try {
      const tempEmail = `${username}@premiumtoolz.local`;
      const { error } = await supabase.auth.signInWithPassword({ email: tempEmail, password });
      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message || 'Login fehlgeschlagen' };
    }
  };

  const signInWithPhone = async (phoneNumber, password) => {
    try {
      const { error } = await supabase.auth.signInWithPassword({ phone: `+49${phoneNumber}`, password });
      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message || 'Login fehlgeschlagen' };
    }
  };

  const logout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const resetPassword = async (email) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) throw error;
      return { success: true, message: 'Passwort-Reset E-Mail wurde gesendet.' };
    } catch (error) {
      return { success: false, error: error.message || 'Passwort-Reset fehlgeschlagen' };
    }
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    signUpWithEmail,
    signUpWithUsername,
    signUpWithPhone,
    signInWithEmail,
    signInWithUsername,
    signInWithPhone,
    logout,
    resetPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};


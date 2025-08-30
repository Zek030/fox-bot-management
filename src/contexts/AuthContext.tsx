import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Session, AuthError } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
// Temporäre Typdefinitionen bis die database.types.ts Datei korrekt funktioniert
type Profile = {
  id: string
  email: string | null
  username: string | null
  phone: string | null
  full_name: string | null
  avatar_url: string | null
  bio: string | null
  website: string | null
  location: string | null
  company: string | null
  job_title: string | null
  skills: string[] | null
  experience_years: number | null
  created_at: string
  updated_at: string
  last_login: string | null
  is_verified: boolean
  is_premium: boolean
  subscription_tier: string | null
  subscription_expires: string | null
}

type ProfileInsert = {
  id: string
  email?: string | null
  username?: string | null
  phone?: string | null
  full_name?: string | null
  avatar_url?: string | null
  bio?: string | null
  website?: string | null
  location?: string | null
  company?: string | null
  job_title?: string | null
  skills?: string[] | null
  experience_years?: number | null
  created_at?: string
  updated_at?: string
  last_login?: string | null
  is_verified?: boolean
  is_premium?: boolean
  subscription_tier?: string | null
  subscription_expires?: string | null
}

type ProfileUpdate = {
  id?: string
  email?: string | null
  username?: string | null
  phone?: string | null
  full_name?: string | null
  avatar_url?: string | null
  bio?: string | null
  website?: string | null
  location?: string | null
  company?: string | null
  job_title?: string | null
  skills?: string[] | null
  experience_years?: number | null
  created_at?: string
  updated_at?: string
  last_login?: string | null
  is_verified?: boolean
  is_premium?: boolean
  subscription_tier?: string | null
  subscription_expires?: string | null
}

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  isAuthenticated: boolean;
  loading: boolean;
  signUpWithEmail: (email: string, password: string, profileData?: Partial<ProfileInsert>) => Promise<AuthResult>;
  signUpWithUsername: (username: string, password: string, profileData?: Partial<ProfileInsert>) => Promise<AuthResult>;
  signUpWithPhone: (phoneNumber: string, password: string, profileData?: Partial<ProfileInsert>) => Promise<AuthResult>;
  signInWithEmail: (email: string, password: string) => Promise<AuthResult>;
  signInWithUsername: (username: string, password: string) => Promise<AuthResult>;
  signInWithPhone: (phoneNumber: string, password: string) => Promise<AuthResult>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<AuthResult>;
  updateProfile: (updates: Partial<ProfileUpdate>) => Promise<AuthResult>;
  refreshProfile: () => Promise<void>;
}

interface AuthResult {
  success: boolean;
  message?: string;
  error?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth muss innerhalb eines AuthProviders verwendet werden');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Benutzerprofil abrufen
  const fetchProfile = async (userId: string): Promise<Profile | null> => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) {
        console.error('Fehler beim Abrufen des Profils:', error);
        return null;
      }

      return data;
    } catch (error) {
      console.error('Fehler beim Abrufen des Profils:', error);
      return null;
    }
  };

  // Benutzerprofil erstellen
  const createProfile = async (userId: string, profileData: Partial<ProfileInsert>): Promise<Profile | null> => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .insert({
          id: userId,
          email: profileData.email || null,
          username: profileData.username || null,
          phone: profileData.phone || null,
          full_name: profileData.full_name || null,
          avatar_url: profileData.avatar_url || null,
          bio: profileData.bio || null,
          website: profileData.website || null,
          location: profileData.location || null,
          company: profileData.company || null,
          job_title: profileData.job_title || null,
          skills: profileData.skills || null,
          experience_years: profileData.experience_years || null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          last_login: new Date().toISOString(),
          is_verified: false,
          is_premium: false,
          subscription_tier: null,
          subscription_expires: null,
        } as any)
        .select()
        .single();

      if (error) {
        console.error('Fehler beim Erstellen des Profils:', error);
        return null;
      }

      return data;
    } catch (error) {
      console.error('Fehler beim Erstellen des Profils:', error);
      return null;
    }
  };

  // Profil aktualisieren
  const updateProfile = async (updates: Partial<ProfileUpdate>): Promise<AuthResult> => {
    if (!user) {
      return { success: false, error: 'Kein Benutzer angemeldet' };
    }

    try {
      const updateData = {
        ...updates,
        updated_at: new Date().toISOString(),
      };
      
      const { error } = await supabase
        .from('profiles')
        .update(updateData as any)
        .eq('id', user.id);

      if (error) throw error;

      // Profil neu laden
      await refreshProfile();

      return { success: true, message: 'Profil erfolgreich aktualisiert' };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Fehler beim Aktualisieren des Profils' 
      };
    }
  };

  // Profil neu laden
  const refreshProfile = async (): Promise<void> => {
    if (user) {
      const userProfile = await fetchProfile(user.id);
      setProfile(userProfile);
    }
  };

  useEffect(() => {
    // Beim Start prüfen, ob ein Benutzer bereits eingeloggt ist
    const checkAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          setUser(session.user);
          setIsAuthenticated(true);
          
          // Profil abrufen
          const userProfile = await fetchProfile(session.user.id);
          setProfile(userProfile);
        }
      } catch (error) {
        console.error('Auth check error:', error);
      } finally {
        setLoading(false);
      }
    };

    // Auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN' && session) {
          setUser(session.user);
          setIsAuthenticated(true);
          
          // Profil abrufen oder erstellen
          let userProfile = await fetchProfile(session.user.id);
          if (!userProfile) {
            // Profil erstellen, falls es nicht existiert
            userProfile = await createProfile(session.user.id, {
              email: session.user.email,
              phone: session.user.phone,
            });
          }
          setProfile(userProfile);
        } else if (event === 'SIGNED_OUT') {
          setUser(null);
          setProfile(null);
          setIsAuthenticated(false);
        }
        setLoading(false);
      }
    );

    checkAuth();

    return () => subscription.unsubscribe();
  }, []);

  const signUpWithEmail = async (email: string, password: string, profileData?: Partial<ProfileInsert>): Promise<AuthResult> => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: profileData || {}
        }
      });

      if (error) throw error;

      return { 
        success: true, 
        message: 'Registrierung erfolgreich! Bitte bestätigen Sie Ihre E-Mail-Adresse.' 
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Registrierung fehlgeschlagen' 
      };
    }
  };

  const signUpWithUsername = async (username: string, password: string, profileData?: Partial<ProfileInsert>): Promise<AuthResult> => {
    try {
      // Für Username-basierte Registrierung verwenden wir eine temporäre E-Mail
      const tempEmail = `${username}@premiumtoolz.local`;
      const { data, error } = await supabase.auth.signUp({
        email: tempEmail,
        password,
        options: {
          data: {
            username,
            ...profileData
          }
        }
      });

      if (error) throw error;

      return { 
        success: true, 
        message: 'Registrierung erfolgreich!' 
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Registrierung fehlgeschlagen' 
      };
    }
  };

  const signUpWithPhone = async (phoneNumber: string, password: string, profileData?: Partial<ProfileInsert>): Promise<AuthResult> => {
    try {
      const { data, error } = await supabase.auth.signUp({
        phone: `+49${phoneNumber}`,
        password,
        options: {
          data: {
            phone: phoneNumber,
            ...profileData
          }
        }
      });

      if (error) throw error;

      return { 
        success: true, 
        message: 'Registrierung erfolgreich! Bitte bestätigen Sie Ihre Handynummer.' 
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Registrierung fehlgeschlagen' 
      };
    }
  };

  const signInWithEmail = async (email: string, password: string): Promise<AuthResult> => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;

      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Login fehlgeschlagen' 
      };
    }
  };

  const signInWithUsername = async (username: string, password: string): Promise<AuthResult> => {
    try {
      // Für Username-basierten Login verwenden wir die gespeicherte E-Mail
      const tempEmail = `${username}@premiumtoolz.local`;
      const { data, error } = await supabase.auth.signInWithPassword({
        email: tempEmail,
        password
      });

      if (error) throw error;

      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Login fehlgeschlagen' 
      };
    }
  };

  const signInWithPhone = async (phoneNumber: string, password: string): Promise<AuthResult> => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        phone: `+49${phoneNumber}`,
        password
      });

      if (error) throw error;

      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Login fehlgeschlagen' 
      };
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await supabase.auth.signOut();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const resetPassword = async (email: string): Promise<AuthResult> => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) throw error;
      return { success: true, message: 'Passwort-Reset E-Mail wurde gesendet.' };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Passwort-Reset fehlgeschlagen' 
      };
    }
  };

  const value: AuthContextType = {
    user,
    profile,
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
    updateProfile,
    refreshProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

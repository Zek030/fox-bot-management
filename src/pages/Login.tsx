import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Mail, User, Phone, Lock, Eye, EyeOff, Loader, UserPlus, LogIn } from 'lucide-react';
import toast from 'react-hot-toast';
// Temporäre Typdefinition für ProfileInsert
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

const Login: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [authMethod, setAuthMethod] = useState<'email' | 'username' | 'phone'>('email');
  const [showPassword, setShowPassword] = useState(false);
  const [showProfileForm, setShowProfileForm] = useState(false);
  
  // Form states
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Profile states
  const [fullName, setFullName] = useState('');
  const [bio, setBio] = useState('');
  const [company, setCompany] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [location, setLocation] = useState('');
  const [website, setWebsite] = useState('');
  
  const [loading, setLoading] = useState(false);
  const { 
    signUpWithEmail, 
    signUpWithUsername, 
    signUpWithPhone,
    signInWithEmail, 
    signInWithUsername, 
    signInWithPhone,
    resetPassword 
  } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isLogin && password !== confirmPassword) {
      toast.error('Passwörter stimmen nicht überein');
      return;
    }

    if (!isLogin && password.length < 6) {
      toast.error('Passwort muss mindestens 6 Zeichen lang sein');
      return;
    }

    setLoading(true);
    
    try {
      let result;
      
      if (isLogin) {
        // Login
        switch (authMethod) {
          case 'email':
            result = await signInWithEmail(email, password);
            break;
          case 'username':
            result = await signInWithUsername(username, password);
            break;
          case 'phone':
            result = await signInWithPhone(phoneNumber, password);
            break;
          default:
            result = { success: false, error: 'Ungültige Authentifizierungsmethode' };
        }
      } else {
        // Registrierung
        const profileData: Partial<ProfileInsert> = {
          full_name: fullName || undefined,
          bio: bio || undefined,
          company: company || undefined,
          job_title: jobTitle || undefined,
          location: location || undefined,
          website: website || undefined,
        };

        switch (authMethod) {
          case 'email':
            result = await signUpWithEmail(email, password, profileData);
            break;
          case 'username':
            result = await signUpWithUsername(username, password, profileData);
            break;
          case 'phone':
            result = await signUpWithPhone(phoneNumber, password, profileData);
            break;
          default:
            result = { success: false, error: 'Ungültige Authentifizierungsmethode' };
        }
      }
      
      if (result.success) {
        if (isLogin) {
          toast.success('Erfolgreich eingeloggt!');
        } else {
          toast.success(result.message || 'Registrierung erfolgreich!');
        }
      } else {
        toast.error(result.error || 'Operation fehlgeschlagen');
      }
    } catch (error) {
      toast.error('Ein unerwarteter Fehler ist aufgetreten');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    if (!email.trim()) {
      toast.error('Bitte geben Sie Ihre E-Mail-Adresse ein');
      return;
    }

    setLoading(true);
    try {
      const result = await resetPassword(email);
      if (result.success) {
        toast.success(result.message || 'E-Mail zum Zurücksetzen des Passworts gesendet');
      } else {
        toast.error(result.error || 'Fehler beim Senden der E-Mail');
      }
    } catch (error) {
      toast.error('Passwort-Reset fehlgeschlagen');
    } finally {
      setLoading(false);
    }
  };

  const clearForm = () => {
    setEmail('');
    setUsername('');
    setPhoneNumber('');
    setPassword('');
    setConfirmPassword('');
    setFullName('');
    setBio('');
    setCompany('');
    setJobTitle('');
    setLocation('');
    setWebsite('');
  };

  const switchMode = () => {
    setIsLogin(!isLogin);
    setShowProfileForm(false);
    clearForm();
  };

  const switchAuthMethod = (method: 'email' | 'username' | 'phone') => {
    setAuthMethod(method);
    clearForm();
  };

  const getInputField = () => {
    switch (authMethod) {
      case 'email':
        return (
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              E-Mail-Adresse
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ihre.email@beispiel.de"
                className="input-field pl-10"
                disabled={loading}
                required
              />
            </div>
          </div>
        );
      case 'username':
        return (
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
              Benutzername
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="ihr_benutzername"
                className="input-field pl-10"
                disabled={loading}
                required
              />
            </div>
          </div>
        );
      case 'phone':
        return (
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
              Handynummer
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Phone className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="phone"
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="151 12345678"
                className="input-field pl-10"
                disabled={loading}
                required
              />
            </div>
            <p className="mt-1 text-xs text-gray-500">
              Geben Sie Ihre Handynummer ohne Ländervorwahl ein
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  const getProfileForm = () => {
    if (!showProfileForm || isLogin) return null;

    return (
      <div className="space-y-4 border-t pt-4">
        <h3 className="text-lg font-medium text-gray-900">Profil-Informationen (Optional)</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
              Vollständiger Name
            </label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Max Mustermann"
              className="input-field"
              disabled={loading}
            />
          </div>
          
          <div>
            <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
              Unternehmen
            </label>
            <input
              id="company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Premium Toolz GmbH"
              className="input-field"
              disabled={loading}
            />
          </div>
          
          <div>
            <label htmlFor="jobTitle" className="block text-sm font-medium text-gray-700 mb-2">
              Jobtitel
            </label>
            <input
              id="jobTitle"
              type="text"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="Marketing Manager"
              className="input-field"
              disabled={loading}
            />
          </div>
          
          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
              Standort
            </label>
            <input
              id="location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Berlin, Deutschland"
              className="input-field"
              disabled={loading}
            />
          </div>
        </div>
        
        <div>
          <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-2">
            Website
          </label>
          <input
            id="website"
            type="url"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="https://ihre-website.de"
            className="input-field"
            disabled={loading}
          />
        </div>
        
        <div>
          <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-2">
            Über mich
          </label>
          <textarea
            id="bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Kurze Beschreibung über sich..."
            rows={3}
            className="input-field"
            disabled={loading}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 px-4">
      <div className="max-w-md w-full">
        {/* Logo & Header */}
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mb-4">
            <Lock className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Premium Toolz</h1>
          <p className="text-gray-600">Underground Marketing Berlin</p>
        </div>

        {/* Auth Method Tabs */}
        <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
          <button
            onClick={() => switchAuthMethod('email')}
            className={`flex-1 py-2 px-3 text-sm font-medium rounded-md transition-colors ${
              authMethod === 'email'
                ? 'bg-white text-primary-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Mail className="h-4 w-4 mx-auto mb-1" />
            E-Mail
          </button>
          <button
            onClick={() => switchAuthMethod('username')}
            className={`flex-1 py-2 px-3 text-sm font-medium rounded-md transition-colors ${
              authMethod === 'username'
                ? 'bg-white text-primary-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <User className="h-4 w-4 mx-auto mb-1" />
            Benutzername
          </button>
          <button
            onClick={() => switchAuthMethod('phone')}
            className={`flex-1 py-2 px-3 text-sm font-medium rounded-md transition-colors ${
              authMethod === 'phone'
                ? 'bg-white text-primary-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Phone className="h-4 w-4 mx-auto mb-1" />
            Handy
          </button>
        </div>

        {/* Login/Register Toggle */}
        <div className="text-center mb-6">
          <button
            onClick={switchMode}
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            {isLogin ? 'Noch kein Konto? Jetzt registrieren' : 'Bereits ein Konto? Jetzt einloggen'}
          </button>
        </div>

        {/* Form */}
        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-6">
            {getInputField()}

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Passwort
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Ihr Passwort"
                  className="input-field pl-10 pr-10"
                  disabled={loading}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
            </div>

            {!isLogin && (
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                  Passwort bestätigen
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="confirmPassword"
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Passwort wiederholen"
                    className="input-field pl-10"
                    disabled={loading}
                    required
                  />
                </div>
              </div>
            )}

            {/* Profile Form Toggle für Registrierung */}
            {!isLogin && (
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setShowProfileForm(!showProfileForm)}
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  {showProfileForm ? 'Profil-Formular ausblenden' : 'Profil-Informationen hinzufügen'}
                </button>
              </div>
            )}

            {/* Profile Form */}
            {getProfileForm()}

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary flex items-center justify-center"
            >
              {loading ? (
                <>
                  <Loader className="h-4 w-4 mr-2 animate-spin" />
                  {isLogin ? 'Wird eingeloggt...' : 'Wird registriert...'}
                </>
              ) : (
                <>
                  {isLogin ? (
                    <>
                      <LogIn className="h-4 w-4 mr-2" />
                      Einloggen
                    </>
                  ) : (
                    <>
                      <UserPlus className="h-4 w-4 mr-2" />
                      Registrieren
                    </>
                  )}
                </>
              )}
            </button>
          </form>

          {/* Password Reset */}
          {isLogin && authMethod === 'email' && (
            <div className="mt-4 text-center">
              <button
                onClick={handlePasswordReset}
                disabled={loading}
                className="text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                Passwort vergessen?
              </button>
            </div>
          )}

          {/* Terms */}
          {!isLogin && (
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Durch die Registrierung stimmen Sie unseren{' '}
                <a href="#" className="text-primary-600 hover:text-primary-700 font-medium">
                  Nutzungsbedingungen
                </a>{' '}
                zu.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500">
            © 2024 Premium Toolz. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

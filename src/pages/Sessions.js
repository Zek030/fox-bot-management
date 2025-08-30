import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Upload, 
  Trash2, 
  Phone,
  Calendar,
  Activity,
  AlertCircle
} from 'lucide-react';
import { sessionsAPI } from '../services/api';
import toast from 'react-hot-toast';

const Sessions = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState('');

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const response = await sessionsAPI.getAll();
      setSessions(response.data);
    } catch (error) {
      toast.error('Fehler beim Laden der Sessions');
    } finally {
      setLoading(false);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Prüfen ob es eine .session Datei ist
      if (!file.name.endsWith('.session')) {
        toast.error('Bitte wählen Sie eine .session Datei aus');
        e.target.value = '';
        return;
      }
      
      if (file.size > 10 * 1024 * 1024) { // 10MB Limit
        toast.error('Datei ist zu groß. Maximale Größe: 10MB');
        e.target.value = '';
        return;
      }
      
      setSelectedFile(file);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    
    if (!selectedFile || !phoneNumber.trim()) {
      toast.error('Bitte wählen Sie eine Datei aus und geben Sie eine Handynummer ein');
      return;
    }

    setUploading(true);
    
    try {
      const formData = new FormData();
      formData.append('session_file', selectedFile);
      formData.append('phone_number', phoneNumber);
      
      await sessionsAPI.upload(formData);
      
      toast.success('Session erfolgreich hochgeladen');
      
      // Form zurücksetzen
      setSelectedFile(null);
      setPhoneNumber('');
      e.target.reset();
      
      // Sessions neu laden
      fetchSessions();
    } catch (error) {
      toast.error('Fehler beim Hochladen der Session');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (sessionId) => {
    if (window.confirm('Sind Sie sicher, dass Sie diese Session löschen möchten?')) {
      try {
        await sessionsAPI.delete(sessionId);
        toast.success('Session erfolgreich gelöscht');
        fetchSessions();
      } catch (error) {
        toast.error('Fehler beim Löschen der Session');
      }
    }
  };

  const getFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileName = (filePath) => {
    return filePath.split('/').pop();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Session-Verwaltung</h1>
        <p className="text-gray-600">Laden Sie Telegram-Session-Dateien hoch und verwalten Sie Userbot-Sessions</p>
      </div>

      {/* Upload Section */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Neue Session hochladen</h2>
        
        <form onSubmit={handleUpload} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Session-Datei (.session)
              </label>
              <div className="flex items-center justify-center w-full">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    {selectedFile ? (
                      <>
                        <FileText className="h-8 w-8 text-gray-400 mb-2" />
                        <p className="text-sm text-gray-500">{selectedFile.name}</p>
                        <p className="text-xs text-gray-400">{getFileSize(selectedFile.size)}</p>
                      </>
                    ) : (
                      <>
                        <Upload className="h-8 w-8 text-gray-400 mb-2" />
                        <p className="text-sm text-gray-500">
                          <span className="font-semibold">Klicken Sie zum Hochladen</span> oder Datei hierher ziehen
                        </p>
                        <p className="text-xs text-gray-400">Nur .session Dateien (MAX. 10MB)</p>
                      </>
                    )}
                  </div>
                  <input
                    type="file"
                    className="hidden"
                    accept=".session"
                    onChange={handleFileSelect}
                    required
                  />
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Handynummer
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-500 text-sm">+49</span>
                </div>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="151 12345678"
                  className="input-field pl-12"
                  required
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Handynummer ohne Ländervorwahl
              </p>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={uploading || !selectedFile || !phoneNumber.trim()}
              className="btn-primary flex items-center"
            >
              {uploading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Wird hochgeladen...
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4 mr-2" />
                  Session hochladen
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Sessions List */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Hochgeladene Sessions</h2>
        
        {sessions.length === 0 ? (
          <div className="card text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Keine Sessions vorhanden</h3>
            <p className="text-gray-600">
              Laden Sie Ihre erste Telegram-Session hoch, um mit Userbots zu arbeiten
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {sessions.map((session) => (
              <div key={session.id} className="card">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${session.is_active ? 'bg-green-100' : 'bg-gray-100'}`}>
                      <FileText className={`h-5 w-5 ${session.is_active ? 'text-green-600' : 'text-gray-600'}`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {getFileName(session.session_file_path)}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {session.is_active ? 'Aktiv' : 'Inaktiv'}
                      </p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleDelete(session.id)}
                      className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="text-sm">
                    <span className="text-gray-500 flex items-center">
                      <Phone className="h-3 w-3 mr-1" />
                      Handynummer:
                    </span>
                    <p className="text-gray-900">+49 {session.phone_number}</p>
                  </div>

                  <div className="text-sm">
                    <span className="text-gray-500 flex items-center">
                      <FileText className="h-3 w-3 mr-1" />
                      Dateipfad:
                    </span>
                    <p className="text-gray-900 font-mono text-xs truncate">
                      {session.session_file_path}
                    </p>
                  </div>

                  <div className="text-sm">
                    <span className="text-gray-500 flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      Hochgeladen:
                    </span>
                    <p className="text-gray-900">
                      {new Date(session.created_at).toLocaleDateString('de-DE')}
                    </p>
                  </div>

                  {session.last_used && (
                    <div className="text-sm">
                      <span className="text-gray-500 flex items-center">
                        <Activity className="h-3 w-3 mr-1" />
                        Zuletzt verwendet:
                      </span>
                      <p className="text-gray-900">
                        {new Date(session.last_used).toLocaleString('de-DE')}
                      </p>
                    </div>
                  )}

                  <div className="pt-2">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      session.is_active 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {session.is_active ? 'Aktiv' : 'Inaktiv'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Info Section */}
      <div className="card bg-blue-50 border-blue-200">
        <div className="flex items-start space-x-3">
          <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="text-sm font-medium text-blue-900">Wichtige Informationen</h3>
            <div className="mt-2 text-sm text-blue-700 space-y-1">
              <p>• Session-Dateien werden sicher auf dem Server gespeichert</p>
              <p>• Nur .session Dateien werden akzeptiert (max. 10MB)</p>
              <p>• Die Handynummer muss mit der Session übereinstimmen</p>
              <p>• Sessions werden für Userbot-Funktionen verwendet</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sessions;

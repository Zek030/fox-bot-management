import React, { useState } from 'react';
import { CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react';

const GroupCheck = () => {
  const [groups, setGroups] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleCheck = async () => {
    if (!groups.trim()) {
      alert('Bitte geben Sie mindestens eine Gruppe ein.');
      return;
    }

    setLoading(true);
    try {
      const groupList = groups.split('\n').filter(group => group.trim());
      
      const response = await fetch('/.netlify/functions/groupcheck', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ groups: groupList }),
      });

      if (!response.ok) {
        throw new Error('Fehler beim Überprüfen der Gruppen');
      }

      const data = await response.json();
      setResults(data.results || []);
    } catch (error) {
      console.error('Group check error:', error);
      alert('Fehler beim Überprüfen der Gruppen: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'available':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'unavailable':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'checking':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'available':
        return 'Verfügbar';
      case 'unavailable':
        return 'Nicht verfügbar';
      case 'checking':
        return 'Wird überprüft';
      default:
        return 'Unbekannt';
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Group Check</h1>
        <p className="text-gray-600">
          Überprüfen Sie die Verfügbarkeit von Telegram-Gruppen, Kanälen oder anderen Ressourcen.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="mb-4">
          <label htmlFor="groups" className="block text-sm font-medium text-gray-700 mb-2">
            Gruppen/Kanäle (eine pro Zeile)
          </label>
          <textarea
            id="groups"
            value={groups}
            onChange={(e) => setGroups(e.target.value)}
            placeholder="Beispiele:&#10;@groupname&#10;https://t.me/groupname&#10;groupname"
            className="w-full h-32 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <button
          onClick={handleCheck}
          disabled={loading || !groups.trim()}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200"
        >
          {loading ? 'Überprüfe...' : 'Gruppen überprüfen'}
        </button>
      </div>

      {results.length > 0 && (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Ergebnisse</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Gruppe
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Zuletzt überprüft
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Grund
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {results.map((result, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {result.group}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {getStatusIcon(result.status)}
                        <span className="ml-2 text-sm text-gray-900">
                          {getStatusText(result.status)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {result.lastChecked ? new Date(result.lastChecked).toLocaleString('de-DE') : '-'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {result.reason || '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default GroupCheck;

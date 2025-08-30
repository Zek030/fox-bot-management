import React, { useState, useEffect } from 'react';
import { 
  Bot, 
  Plus, 
  Play, 
  Square, 
  Edit, 
  Trash2
} from 'lucide-react';
import { botsAPI } from '../services/api';
import toast from 'react-hot-toast';

const Bots = () => {
  const [bots, setBots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingBot, setEditingBot] = useState(null);
  const [formData, setFormData] = useState({
    bot_token: '',
    bot_name: ''
  });

  useEffect(() => {
    fetchBots();
  }, []);

  const fetchBots = async () => {
    try {
      const response = await botsAPI.getAll();
      setBots(response.data);
    } catch (error) {
      toast.error('Fehler beim Laden der Bots');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.bot_token.trim() || !formData.bot_name.trim()) {
      toast.error('Bitte füllen Sie alle Felder aus');
      return;
    }

    try {
      if (editingBot) {
        await botsAPI.update(editingBot.id, formData);
        toast.success('Bot erfolgreich aktualisiert');
      } else {
        await botsAPI.create(formData);
        toast.success('Bot erfolgreich erstellt');
      }
      
      setShowModal(false);
      setEditingBot(null);
      setFormData({ bot_token: '', bot_name: '' });
      fetchBots();
    } catch (error) {
      toast.error('Fehler beim Speichern des Bots');
    }
  };

  const handleEdit = (bot) => {
    setEditingBot(bot);
    setFormData({
      bot_token: bot.bot_token,
      bot_name: bot.bot_name
    });
    setShowModal(true);
  };

  const handleDelete = async (botId) => {
    if (window.confirm('Sind Sie sicher, dass Sie diesen Bot löschen möchten?')) {
      try {
        await botsAPI.delete(botId);
        toast.success('Bot erfolgreich gelöscht');
        fetchBots();
      } catch (error) {
        toast.error('Fehler beim Löschen des Bots');
      }
    }
  };

  const handleStartStop = async (bot) => {
    try {
      if (bot.is_active) {
        await botsAPI.stop(bot.id);
        toast.success('Bot gestoppt');
      } else {
        await botsAPI.start(bot.id);
        toast.success('Bot gestartet');
      }
      fetchBots();
    } catch (error) {
      toast.error('Fehler beim Starten/Stoppen des Bots');
    }
  };

  const BotModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <h2 className="text-xl font-semibold mb-4">
          {editingBot ? 'Bot bearbeiten' : 'Neuen Bot hinzufügen'}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Bot-Name
            </label>
            <input
              type="text"
              value={formData.bot_name}
              onChange={(e) => setFormData({ ...formData, bot_name: e.target.value })}
              className="input-field"
              placeholder="Mein Marketing Bot"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Bot-Token
            </label>
            <input
              type="text"
              value={formData.bot_token}
              onChange={(e) => setFormData({ ...formData, bot_token: e.target.value })}
              className="input-field"
              placeholder="123456789:ABCdefGHIjklMNOpqrsTUVwxyz"
            />
            <p className="text-xs text-gray-500 mt-1">
              Token von @BotFather erhalten
            </p>
          </div>
          
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={() => {
                setShowModal(false);
                setEditingBot(null);
                setFormData({ bot_token: '', bot_name: '' });
              }}
              className="flex-1 btn-secondary"
            >
              Abbrechen
            </button>
            <button type="submit" className="flex-1 btn-primary">
              {editingBot ? 'Aktualisieren' : 'Erstellen'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );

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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Bot-Verwaltung</h1>
          <p className="text-gray-600">Verwalten Sie Ihre Telegram-Bots und deren Status</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="btn-primary flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          Neuer Bot
        </button>
      </div>

      {/* Bots Grid */}
      {bots.length === 0 ? (
        <div className="card text-center py-12">
          <Bot className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Keine Bots vorhanden</h3>
          <p className="text-gray-600 mb-4">
            Erstellen Sie Ihren ersten Bot, um mit dem Marketing zu beginnen
          </p>
          <button
            onClick={() => setShowModal(true)}
            className="btn-primary"
          >
            Ersten Bot erstellen
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bots.map((bot) => (
            <div key={bot.id} className="card">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${bot.is_active ? 'bg-green-100' : 'bg-gray-100'}`}>
                    <Bot className={`h-5 w-5 ${bot.is_active ? 'text-green-600' : 'text-gray-600'}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{bot.bot_name}</h3>
                    <p className="text-sm text-gray-500">
                      {bot.is_active ? 'Aktiv' : 'Inaktiv'}
                    </p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(bot)}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(bot.id)}
                    className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-sm">
                  <span className="text-gray-500">Token:</span>
                  <p className="text-gray-900 font-mono text-xs truncate">
                    {bot.bot_token}
                  </p>
                </div>
                
                <div className="text-sm">
                  <span className="text-gray-500">Erstellt:</span>
                  <p className="text-gray-900">
                    {new Date(bot.created_at).toLocaleDateString('de-DE')}
                  </p>
                </div>

                {bot.last_activity && (
                  <div className="text-sm">
                    <span className="text-gray-500">Letzte Aktivität:</span>
                    <p className="text-gray-900">
                      {new Date(bot.last_activity).toLocaleDateString('de-DE')}
                    </p>
                  </div>
                )}

                <button
                  onClick={() => handleStartStop(bot)}
                  className={`w-full flex items-center justify-center py-2 px-4 rounded-lg transition-colors ${
                    bot.is_active
                      ? 'bg-red-100 text-red-700 hover:bg-red-200'
                      : 'bg-green-100 text-green-700 hover:bg-green-200'
                  }`}
                >
                  {bot.is_active ? (
                    <>
                      <Square className="h-4 w-4 mr-2" />
                      Stoppen
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Starten
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && <BotModal />}
    </div>
  );
};

export default Bots;

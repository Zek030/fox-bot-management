import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, 
  Plus, 
  Edit, 
  Trash2, 
  Send,
  Clock,
  Calendar,
  Bot,
  Users,
  Repeat
} from 'lucide-react';
import { messagesAPI, botsAPI, groupsAPI } from '../services/api';
import toast from 'react-hot-toast';

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const [bots, setBots] = useState([]);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingMessage, setEditingMessage] = useState(null);
  const [formData, setFormData] = useState({
    bot_id: '',
    message_text: '',
    group_id: '',
    interval_minutes: '',
    next_send_time: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [messagesRes, botsRes, groupsRes] = await Promise.all([
        messagesAPI.getAll(),
        botsAPI.getAll(),
        groupsAPI.getAll()
      ]);
      
      setMessages(messagesRes.data);
      setBots(botsRes.data);
      setGroups(groupsRes.data);
    } catch (error) {
      toast.error('Fehler beim Laden der Daten');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.bot_id || !formData.message_text.trim() || !formData.group_id) {
      toast.error('Bitte füllen Sie alle Pflichtfelder aus');
      return;
    }

    const messageData = {
      ...formData,
      bot_id: parseInt(formData.bot_id),
      group_id: formData.group_id,
      interval_minutes: formData.interval_minutes ? parseInt(formData.interval_minutes) : null,
      next_send_time: formData.next_send_time || null
    };

    try {
      if (editingMessage) {
        await messagesAPI.update(editingMessage.id, messageData);
        toast.success('Nachricht erfolgreich aktualisiert');
      } else {
        await messagesAPI.create(messageData);
        toast.success('Nachricht erfolgreich erstellt');
      }
      
      setShowModal(false);
      setEditingMessage(null);
      setFormData({
        bot_id: '',
        message_text: '',
        group_id: '',
        interval_minutes: '',
        next_send_time: ''
      });
      fetchData();
    } catch (error) {
      toast.error('Fehler beim Speichern der Nachricht');
    }
  };

  const handleEdit = (message) => {
    setEditingMessage(message);
    setFormData({
      bot_id: message.bot_id.toString(),
      message_text: message.message_text,
      group_id: message.group_id,
      interval_minutes: message.interval_minutes?.toString() || '',
      next_send_time: message.next_send_time ? new Date(message.next_send_time).toISOString().slice(0, 16) : ''
    });
    setShowModal(true);
  };

  const handleDelete = async (messageId) => {
    if (window.confirm('Sind Sie sicher, dass Sie diese Nachricht löschen möchten?')) {
      try {
        await messagesAPI.delete(messageId);
        toast.success('Nachricht erfolgreich gelöscht');
        fetchData();
      } catch (error) {
        toast.error('Fehler beim Löschen der Nachricht');
      }
    }
  };

  const handleSend = async (messageId) => {
    try {
      await messagesAPI.send(messageId);
      toast.success('Nachricht erfolgreich gesendet');
      fetchData();
    } catch (error) {
      toast.error('Fehler beim Senden der Nachricht');
    }
  };

  const getBotName = (botId) => {
    const bot = bots.find(b => b.id === botId);
    return bot ? bot.bot_name : 'Unbekannter Bot';
  };

  const getGroupName = (groupId) => {
    const group = groups.find(g => g.group_id === groupId);
    return group ? group.group_name : groupId;
  };

  const MessageModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">
          {editingMessage ? 'Nachricht bearbeiten' : 'Neue Nachricht erstellen'}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Bot *
              </label>
              <select
                value={formData.bot_id}
                onChange={(e) => setFormData({ ...formData, bot_id: e.target.value })}
                className="input-field"
                required
              >
                <option value="">Bot auswählen</option>
                {bots.map((bot) => (
                  <option key={bot.id} value={bot.id}>
                    {bot.bot_name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Gruppe *
              </label>
              <select
                value={formData.group_id}
                onChange={(e) => setFormData({ ...formData, group_id: e.target.value })}
                className="input-field"
                required
              >
                <option value="">Gruppe auswählen</option>
                {groups.map((group) => (
                  <option key={group.id} value={group.group_id}>
                    {group.group_name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nachrichtentext *
            </label>
            <textarea
              value={formData.message_text}
              onChange={(e) => setFormData({ ...formData, message_text: e.target.value })}
              className="input-field"
              rows={4}
              placeholder="Geben Sie Ihre Marketing-Nachricht ein..."
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Intervall (Minuten)
              </label>
              <input
                type="number"
                value={formData.interval_minutes}
                onChange={(e) => setFormData({ ...formData, interval_minutes: e.target.value })}
                className="input-field"
                placeholder="60"
                min="1"
              />
              <p className="text-xs text-gray-500 mt-1">
                Leer lassen für einmalige Nachrichten
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nächster Sendetermin
              </label>
              <input
                type="datetime-local"
                value={formData.next_send_time}
                onChange={(e) => setFormData({ ...formData, next_send_time: e.target.value })}
                className="input-field"
              />
              <p className="text-xs text-gray-500 mt-1">
                Für geplante Nachrichten
              </p>
            </div>
          </div>
          
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={() => {
                setShowModal(false);
                setEditingMessage(null);
                setFormData({
                  bot_id: '',
                  message_text: '',
                  group_id: '',
                  interval_minutes: '',
                  next_send_time: ''
                });
              }}
              className="flex-1 btn-secondary"
            >
              Abbrechen
            </button>
            <button type="submit" className="flex-1 btn-primary">
              {editingMessage ? 'Aktualisieren' : 'Erstellen'}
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
          <h1 className="text-3xl font-bold text-gray-900">Nachrichten-Verwaltung</h1>
          <p className="text-gray-600">Erstellen und verwalten Sie Marketing-Nachrichten mit Zeitplanung</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="btn-primary flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          Neue Nachricht
        </button>
      </div>

      {/* Messages Grid */}
      {messages.length === 0 ? (
        <div className="card text-center py-12">
          <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Keine Nachrichten vorhanden</h3>
          <p className="text-gray-600 mb-4">
            Erstellen Sie Ihre erste Nachricht, um mit dem Marketing zu beginnen
          </p>
          <button
            onClick={() => setShowModal(true)}
            className="btn-primary"
          >
            Erste Nachricht erstellen
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {messages.map((message) => (
            <div key={message.id} className="card">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${message.is_active ? 'bg-green-100' : 'bg-gray-100'}`}>
                    <MessageSquare className={`h-5 w-5 ${message.is_active ? 'text-green-600' : 'text-gray-600'}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {message.message_text.length > 50 
                        ? `${message.message_text.substring(0, 50)}...` 
                        : message.message_text
                      }
                    </h3>
                    <p className="text-sm text-gray-500">
                      {message.is_active ? 'Aktiv' : 'Inaktiv'}
                    </p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleSend(message.id)}
                    className="p-2 text-blue-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Jetzt senden"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleEdit(message)}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(message.id)}
                    className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-sm">
                  <span className="text-gray-500 flex items-center">
                    <Bot className="h-3 w-3 mr-1" />
                    Bot:
                  </span>
                  <p className="text-gray-900">{getBotName(message.bot_id)}</p>
                </div>

                <div className="text-sm">
                  <span className="text-gray-500 flex items-center">
                    <Users className="h-3 w-3 mr-1" />
                    Gruppe:
                  </span>
                  <p className="text-gray-900">{getGroupName(message.group_id)}</p>
                </div>

                {message.interval_minutes && (
                  <div className="text-sm">
                    <span className="text-gray-500 flex items-center">
                      <Repeat className="h-3 w-3 mr-1" />
                      Intervall:
                    </span>
                    <p className="text-gray-900">{message.interval_minutes} Minuten</p>
                  </div>
                )}

                {message.next_send_time && (
                  <div className="text-sm">
                    <span className="text-gray-500 flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      Nächster Sendetermin:
                    </span>
                    <p className="text-gray-900">
                      {new Date(message.next_send_time).toLocaleString('de-DE')}
                    </p>
                  </div>
                )}

                <div className="text-sm">
                  <span className="text-gray-500 flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    Erstellt:
                  </span>
                  <p className="text-gray-900">
                    {new Date(message.created_at).toLocaleDateString('de-DE')}
                  </p>
                </div>

                {message.last_sent && (
                  <div className="text-sm">
                    <span className="text-gray-500 flex items-center">
                      <Send className="h-3 w-3 mr-1" />
                      Zuletzt gesendet:
                    </span>
                    <p className="text-gray-900">
                      {new Date(message.last_sent).toLocaleString('de-DE')}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && <MessageModal />}
    </div>
  );
};

export default Messages;

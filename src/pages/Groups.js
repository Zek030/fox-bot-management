import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Plus, 
  Edit, 
  Trash2, 
  Hash,
  Calendar
} from 'lucide-react';
import { groupsAPI } from '../services/api';
import toast from 'react-hot-toast';

const Groups = () => {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingGroup, setEditingGroup] = useState(null);
  const [formData, setFormData] = useState({
    group_name: '',
    group_id: ''
  });

  useEffect(() => {
    fetchGroups();
  }, []);

  const fetchGroups = async () => {
    try {
      const response = await groupsAPI.getAll();
      setGroups(response.data);
    } catch (error) {
      toast.error('Fehler beim Laden der Gruppen');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.group_name.trim() || !formData.group_id.trim()) {
      toast.error('Bitte füllen Sie alle Felder aus');
      return;
    }

    try {
      if (editingGroup) {
        await groupsAPI.update(editingGroup.id, formData);
        toast.success('Gruppe erfolgreich aktualisiert');
      } else {
        await groupsAPI.create(formData);
        toast.success('Gruppe erfolgreich erstellt');
      }
      
      setShowModal(false);
      setEditingGroup(null);
      setFormData({ group_name: '', group_id: '' });
      fetchGroups();
    } catch (error) {
      toast.error('Fehler beim Speichern der Gruppe');
    }
  };

  const handleEdit = (group) => {
    setEditingGroup(group);
    setFormData({
      group_name: group.group_name,
      group_id: group.group_id
    });
    setShowModal(true);
  };

  const handleDelete = async (groupId) => {
    if (window.confirm('Sind Sie sicher, dass Sie diese Gruppe löschen möchten?')) {
      try {
        await groupsAPI.delete(groupId);
        toast.success('Gruppe erfolgreich gelöscht');
        fetchGroups();
      } catch (error) {
        toast.error('Fehler beim Löschen der Gruppe');
      }
    }
  };

  const GroupModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <h2 className="text-xl font-semibold mb-4">
          {editingGroup ? 'Gruppe bearbeiten' : 'Neue Gruppe hinzufügen'}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Gruppenname
            </label>
            <input
              type="text"
              value={formData.group_name}
              onChange={(e) => setFormData({ ...formData, group_name: e.target.value })}
              className="input-field"
              placeholder="Marketing Gruppe Berlin"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Gruppen-ID
            </label>
            <input
              type="text"
              value={formData.group_id}
              onChange={(e) => setFormData({ ...formData, group_id: e.target.value })}
              className="input-field"
              placeholder="-1001234567890"
            />
            <p className="text-xs text-gray-500 mt-1">
              Telegram-Gruppen-ID (negativer Wert)
            </p>
          </div>
          
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={() => {
                setShowModal(false);
                setEditingGroup(null);
                setFormData({ group_name: '', group_id: '' });
              }}
              className="flex-1 btn-secondary"
            >
              Abbrechen
            </button>
            <button type="submit" className="flex-1 btn-primary">
              {editingGroup ? 'Aktualisieren' : 'Erstellen'}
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
          <h1 className="text-3xl font-bold text-gray-900">Gruppen-Verwaltung</h1>
          <p className="text-gray-600">Verwalten Sie Ihre Telegram-Gruppen für Marketing-Kampagnen</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="btn-primary flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          Neue Gruppe
        </button>
      </div>

      {/* Groups Grid */}
      {groups.length === 0 ? (
        <div className="card text-center py-12">
          <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Keine Gruppen vorhanden</h3>
          <p className="text-gray-600 mb-4">
            Erstellen Sie Ihre erste Gruppe, um mit dem Marketing zu beginnen
          </p>
          <button
            onClick={() => setShowModal(true)}
            className="btn-primary"
          >
            Erste Gruppe erstellen
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {groups.map((group) => (
            <div key={group.id} className="card">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-100 rounded-full">
                    <Users className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{group.group_name}</h3>
                    <p className="text-sm text-gray-500">Telegram Gruppe</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(group)}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(group.id)}
                    className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-sm">
                  <span className="text-gray-500 flex items-center">
                    <Hash className="h-3 w-3 mr-1" />
                    Gruppen-ID:
                  </span>
                  <p className="text-gray-900 font-mono text-xs">
                    {group.group_id}
                  </p>
                </div>
                
                <div className="text-sm">
                  <span className="text-gray-500 flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    Erstellt:
                  </span>
                  <p className="text-gray-900">
                    {new Date(group.created_at).toLocaleDateString('de-DE')}
                  </p>
                </div>

                <div className="pt-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Aktiv
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && <GroupModal />}
    </div>
  );
};

export default Groups;

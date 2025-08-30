import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Bot, 
  Users, 
  MessageSquare, 
  FileText, 
  Plus,
  Activity,
  Clock,
  TrendingUp
} from 'lucide-react';
import { botsAPI, groupsAPI, messagesAPI, sessionsAPI } from '../services/api';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const [stats, setStats] = useState({
    bots: { total: 0, active: 0 },
    groups: { total: 0 },
    messages: { total: 0, scheduled: 0 },
    sessions: { total: 0, active: 0 }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [bots, groups, messages, sessions] = await Promise.all([
        botsAPI.getAll(),
        groupsAPI.getAll(),
        messagesAPI.getAll(),
        sessionsAPI.getAll()
      ]);

      setStats({
        bots: {
          total: bots.data.length,
          active: bots.data.filter(bot => bot.is_active).length
        },
        groups: { total: groups.data.length },
        messages: {
          total: messages.data.length,
          scheduled: messages.data.filter(msg => msg.is_active).length
        },
        sessions: {
          total: sessions.data.length,
          active: sessions.data.filter(session => session.is_active).length
        }
      });
    } catch (error) {
      toast.error('Fehler beim Laden der Dashboard-Daten');
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, subtitle, icon: Icon, color, link }) => (
    <div className="card hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {subtitle && (
            <p className="text-sm text-gray-500">{subtitle}</p>
          )}
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
      {link && (
        <Link to={link} className="mt-4 inline-flex items-center text-sm text-primary-600 hover:text-primary-700">
          <Plus className="h-4 w-4 mr-1" />
          Hinzufügen
        </Link>
      )}
    </div>
  );

  const QuickAction = ({ title, description, icon: Icon, link, color }) => (
    <Link to={link} className="card hover:shadow-md transition-all duration-200 hover:-translate-y-1">
      <div className="flex items-start space-x-4">
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>
          <p className="text-gray-600">{description}</p>
        </div>
      </div>
    </Link>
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
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Willkommen bei Premium Toolz - Übersicht über Ihr Marketing-System</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Aktive Bots"
          value={stats.bots.active}
          subtitle={`von ${stats.bots.total} Bots`}
          icon={Bot}
          color="bg-blue-500"
          link="/bots"
        />
        <StatCard
          title="Gruppen"
          value={stats.groups.total}
          subtitle="Verwaltete Gruppen"
          icon={Users}
          color="bg-green-500"
          link="/groups"
        />
        <StatCard
          title="Geplante Nachrichten"
          value={stats.messages.scheduled}
          subtitle={`von ${stats.messages.total} Nachrichten`}
          icon={MessageSquare}
          color="bg-purple-500"
          link="/messages"
        />
        <StatCard
          title="Aktive Sessions"
          value={stats.sessions.active}
          subtitle={`von ${stats.sessions.total} Sessions`}
          icon={FileText}
          color="bg-orange-500"
          link="/sessions"
        />
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Schnellaktionen</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <QuickAction
            title="Neuen Bot hinzufügen"
            description="Erstellen Sie einen neuen Telegram-Bot für Ihre Kampagnen"
            icon={Bot}
            link="/bots"
            color="bg-blue-500"
          />
          <QuickAction
            title="Gruppe verwalten"
            description="Fügen Sie neue Gruppen hinzu oder verwalten Sie bestehende"
            icon={Users}
            link="/groups"
            color="bg-green-500"
          />
          <QuickAction
            title="Nachricht planen"
            description="Erstellen Sie neue Nachrichten mit Zeitplanung"
            icon={MessageSquare}
            link="/messages"
            color="bg-purple-500"
          />
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Letzte Aktivitäten</h2>
        <div className="card">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-full">
                <Activity className="h-4 w-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">System läuft normal</p>
                <p className="text-xs text-gray-500">Alle Services sind aktiv</p>
              </div>
              <span className="text-xs text-gray-400">Gerade eben</span>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-full">
                <Clock className="h-4 w-4 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Nachrichten-Scheduler aktiv</p>
                <p className="text-xs text-gray-500">{stats.messages.scheduled} Nachrichten geplant</p>
              </div>
              <span className="text-xs text-gray-400">Gerade eben</span>
            </div>

            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-100 rounded-full">
                <TrendingUp className="h-4 w-4 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Performance optimal</p>
                <p className="text-xs text-gray-500">Alle Bots laufen reibungslos</p>
              </div>
              <span className="text-xs text-gray-400">Gerade eben</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

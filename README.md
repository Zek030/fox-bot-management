# 🦊 Fox Bot Management Tool

Ein modernes Web-Tool zur Verwaltung von Telegram Bots mit Group Check Feature.

## 🌐 Live Demo

**https://foxbot030.netlify.app**

## 🚀 Features

- **Bot Management:** Erstelle und verwalte Telegram Bots
- **Group Management:** Verwalte Telegram Gruppen
- **Message Management:** Plane und sende Nachrichten
- **Session Management:** Verwalte Bot-Sessions
- **Group Check:** Überprüfe Telegram Gruppen auf Verfügbarkeit
- **Modern UI:** Responsive Design mit Tailwind CSS
- **Real-time:** Live Updates und Notifications

## 🛠️ Tech Stack

- **Frontend:** React.js, Tailwind CSS, Lucide Icons
- **Backend:** Netlify Functions, Supabase
- **Database:** PostgreSQL (Supabase)
- **Authentication:** Supabase Auth
- **Deployment:** Netlify
- **API:** Telegram Bot API

## 📋 Voraussetzungen

- Node.js 18+
- npm oder yarn
- Supabase Account
- Netlify Account
- Telegram Bot Token

## 🔧 Installation

### 1. Repository klonen
```bash
git clone https://github.com/yourusername/fox-bot-management.git
cd fox-bot-management
```

### 2. Dependencies installieren
```bash
npm install
```

### 3. Environment Variables setzen
Erstelle eine `.env.local` Datei:
```env
# Supabase Configuration
REACT_APP_SUPABASE_URL=your_supabase_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key

# Telegram Bot Configuration
REACT_APP_TELEGRAM_BOT_TOKEN=your_telegram_bot_token

# Application Configuration
REACT_APP_BASE_URL=http://localhost:3000
```

### 4. Lokale Entwicklung starten
```bash
npm start
```

Die App ist dann unter `http://localhost:3000` verfügbar.

## 🗄️ Database Setup

### Supabase Database Schema ausführen

1. Gehe zu [supabase.com/dashboard](https://supabase.com/dashboard)
2. Wähle dein Projekt
3. SQL Editor > New Query
4. Führe `setup-database-safe.sql` aus

## 🚀 Deployment

### Netlify Deployment

#### Automatisch (Git Integration)
1. Verbinde das Repository mit Netlify
2. Setze Build Command: `npm run build`
3. Setze Publish Directory: `build`
4. Setze Environment Variables in Netlify Dashboard

#### Manuell
```bash
# Build erstellen
npm run build

# Netlify CLI installieren
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=build
```

### Environment Variables für Netlify

Setze diese Variablen in Netlify Dashboard:

```env
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
TELEGRAM_BOT_TOKEN=your_telegram_bot_token
REACT_APP_SUPABASE_URL=your_supabase_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
REACT_APP_BASE_URL=https://your-site.netlify.app
NODE_ENV=production
```

## 📁 Projektstruktur

```
frontend/
├── public/                 # Statische Dateien
├── src/
│   ├── components/         # React Komponenten
│   ├── contexts/          # React Contexts
│   ├── lib/              # Utilities und Konfiguration
│   ├── pages/            # Seiten-Komponenten
│   └── services/         # API Services
├── netlify/
│   └── functions/        # Netlify Functions
├── database/
│   └── schema.sql        # Database Schema
└── docs/                 # Dokumentation
```

## 🔑 Konfiguration

### Supabase Setup

1. Erstelle ein neues Supabase Projekt
2. Kopiere URL und Anon Key
3. Führe das Database Schema aus
4. Konfiguriere Authentication (optional)

### Telegram Bot Setup

1. Erstelle einen Bot mit @BotFather
2. Kopiere den Bot Token
3. Setze den Token in den Environment Variables

## 🧪 Testing

```bash
# Unit Tests
npm test

# Build Test
npm run build

# Connection Test
node test-connection.js
```

## 📚 API Dokumentation

### Group Check API

**Endpoint:** `/.netlify/functions/groupcheck`

**Method:** POST

**Body:**
```json
{
  "groups": ["@group1", "@group2", "https://t.me/group3"]
}
```

**Response:**
```json
[
  {
    "group": "@group1",
    "status": "available",
    "lastChecked": "2024-01-01T12:00:00Z",
    "reason": "Group is public and accessible"
  }
]
```

## 🤝 Contributing

1. Fork das Repository
2. Erstelle einen Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Committe deine Änderungen (`git commit -m 'Add some AmazingFeature'`)
4. Push zum Branch (`git push origin feature/AmazingFeature`)
5. Öffne einen Pull Request

## 📄 Lizenz

Dieses Projekt ist unter der MIT Lizenz lizenziert - siehe [LICENSE](LICENSE) Datei für Details.

## 🆘 Support

Bei Problemen:

1. Überprüfe die [Issues](https://github.com/yourusername/fox-bot-management/issues)
2. Erstelle ein neues Issue mit detaillierter Beschreibung
3. Überprüfe die Dokumentation in `/docs`

## 🎯 Roadmap

- [ ] Authentication System
- [ ] Advanced Bot Analytics
- [ ] Bulk Message Sending
- [ ] Message Templates
- [ ] User Management
- [ ] API Rate Limiting
- [ ] Mobile App

## 🙏 Danksagungen

- [Supabase](https://supabase.com) für das Backend
- [Netlify](https://netlify.com) für das Hosting
- [Tailwind CSS](https://tailwindcss.com) für das Styling
- [React](https://reactjs.org) für das Framework

---

**Entwickelt mit ❤️ für die Telegram Bot Community**

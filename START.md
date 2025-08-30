# 🚀 Premium Toolz Frontend - Schnellstart

## Installation & Start

### 1. Abhängigkeiten installieren
```bash
cd frontend
npm install
```

### 2. Frontend starten
```bash
npm start
```

Das Frontend wird automatisch unter `http://localhost:3000` geöffnet.

### 3. Backend starten (separater Terminal)
```bash
cd ../server
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

## 📱 Verfügbare Seiten

- **Dashboard** (`/dashboard`) - Übersicht und Statistiken
- **Bots** (`/bots`) - Telegram-Bot-Verwaltung
- **Gruppen** (`/groups`) - Telegram-Gruppen-Verwaltung  
- **Nachrichten** (`/messages`) - Nachrichten-Planung
- **Sessions** (`/sessions`) - Session-Upload

## 🔧 Konfiguration

Das Frontend kommuniziert automatisch mit dem Backend auf Port 8000.
Falls Sie einen anderen Port verwenden, ändern Sie die `REACT_APP_API_URL` in der `.env`-Datei.

## ✅ Erste Schritte

1. Starten Sie das Backend (Port 8000)
2. Starten Sie das Frontend (Port 3000)
3. Loggen Sie sich mit Ihrer Handynummer ein
4. Erstellen Sie Ihren ersten Bot
5. Fügen Sie Gruppen hinzu
6. Planen Sie Nachrichten

## 🆘 Hilfe

Bei Problemen prüfen Sie:
- Läuft das Backend auf Port 8000?
- Sind alle Abhängigkeiten installiert?
- Browser-Konsole auf Fehler prüfen

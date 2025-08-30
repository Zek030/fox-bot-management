# 🚀 Fox Bot Management Tool - Setup Anleitung

## ✅ Projekt Status
- **Build:** ✅ Funktioniert
- **Supabase:** ✅ Konfiguriert
- **Netlify:** ✅ Bereit für Deployment
- **Group Check Feature:** ✅ Implementiert

## 🔑 Konfigurierte Keys

### Supabase
- **URL:** `https://kjriwqxrgwuxyrepruep.supabase.co`
- **Anon Key:** `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtqcml3cXhyZ3d1eHlyZXBydWVwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY1MDc0NDQsImV4cCI6MjA3MjA4MzQ0NH0.9ckP31l2DcufaWY79ZWKRlFwWYY9kDgcskhm01Pscwo`
- **Service Role Key:** `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtqcml3cXhyZ3d1eHlyZXBydWVwIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjUwNzQ0NCwiZXhwIjoyMDcyMDgzNDQ0fQ.i1svJgxdDUtCSIaurXDsH3y3IlODURmvS9MBhFqLyJU`
- **Database Password:** `Sabine68!1`

### Netlify
- **Auth Token:** `nfp_WTRD7GQC35xkV7g3RkpmYMmKx4Ftxrfc2579`
- **Site ID:** `a8e3500a-a6f5-4951-901e-56da281f3285`

### Telegram
- **Bot Token:** `7706547305:AAFaI89TuMI-_SBLNuAPavf4oXB6J-vZthw`

## 📋 Nächste Schritte

### 1. Telegram Bot Token ✅
Telegram Bot Token ist bereits konfiguriert:
- `env.local` (für lokale Entwicklung) ✅
- Netlify Dashboard (für Produktion) - noch zu setzen

### 2. Supabase Database Schema ausführen
Führe das SQL-Schema aus `database/schema.sql` in deinem Supabase Dashboard aus.

### 3. Lokale Entwicklung starten
```bash
cd frontend
npm start
```

### 4. Netlify Deployment
**Option A: Automatisches Deployment (Git)**
1. Verbinde Repository mit Netlify
2. Setze Build Command: `npm run build`
3. Setze Publish Directory: `build`
4. Konfiguriere Umgebungsvariablen im Netlify Dashboard

**Option B: Manuelles Deployment**
```bash
# Windows PowerShell
.\deploy.ps1

# Linux/Mac
./deploy.sh
```

## 🌐 Umgebungsvariablen für Netlify

Setze folgende Variablen im Netlify Dashboard:

```
SUPABASE_URL=https://kjriwqxrgwuxyrepruep.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtqcml3cXhyZ3d1eHlyZXBydWVwIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjUwNzQ0NCwiZXhwIjoyMDcyMDgzNDQ0fQ.i1svJgxdDUtCSIaurXDsH3y3IlODURmvS9MBhFqLyJU
TELEGRAM_BOT_TOKEN=7706547305:AAFaI89TuMI-_SBLNuAPavf4oXB6J-vZthw
```

## 🔍 Group Check Feature

Das Group Check Feature ist vollständig implementiert:

- **Frontend:** `src/pages/GroupCheck.js`
- **Backend:** `netlify/functions/groupcheck.js`
- **Menü:** "Group Check" Eintrag hinzugefügt
- **Route:** `/group-check`

### Verwendung:
1. Gehe zu "Group Check" im Menü
2. Gib Gruppen ein (eine pro Zeile)
3. Unterstützte Formate:
   - `@groupname`
   - `https://t.me/groupname`
   - `groupname`
   - HTTP URLs

## 🛠️ Troubleshooting

### Build-Fehler
```bash
npm install
npm run build
```

### Supabase-Verbindung
- Überprüfe Browser-Konsole
- Stelle sicher, dass RLS-Policies korrekt sind

### Netlify Functions
- Überprüfe Netlify Function Logs
- Stelle sicher, dass Umgebungsvariablen gesetzt sind

## 📞 Support

Bei Problemen:
1. Überprüfe Browser-Konsole
2. Schaue in Netlify Function Logs
3. Überprüfe Supabase Logs

---

**🎉 Das Projekt ist bereit für den produktiven Einsatz!**

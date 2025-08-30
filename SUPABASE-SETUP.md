Sabine68!1# 🗄️ Supabase Database Setup

## 📋 Database Schema ausführen

Das Fox Bot Management Tool benötigt die Datenbank-Tabellen in Supabase. Führe folgende Schritte aus:

### 1. Gehe zu Supabase Dashboard
- Öffne [supabase.com](https://supabase.com)
- Melde dich an
- Wähle dein Projekt: `kjriwqxrgwuxyrepruep`

### 2. SQL Editor öffnen
- Klicke auf **SQL Editor** im linken Menü
- Klicke auf **New Query**

### 3. Schema ausführen
- Kopiere den gesamten Inhalt aus `database/schema.sql`
- Füge ihn in den SQL Editor ein
- Klicke auf **Run** (▶️)

### 4. Überprüfung
Nach der Ausführung sollten folgende Tabellen existieren:
- `bots`
- `groups` 
- `messages`
- `sessions`
- `group_checks`

### 5. RLS Policies
Das Schema erstellt auch Row Level Security Policies für alle Tabellen.

## 🔧 Alternative: Über Supabase CLI

Falls du Supabase CLI installiert hast:

```bash
# Installiere Supabase CLI
npm install -g supabase

# Login
supabase login

# Verbinde mit deinem Projekt
supabase link --project-ref kjriwqxrgwuxyrepruep

# Führe Schema aus
supabase db push
```

## ✅ Nach dem Setup

1. **Teste die Verbindung:**
   ```bash
   node test-connection.js
   ```

2. **Überprüfe die Website:**
   - Gehe zu https://foxbot030.netlify.app
   - Die App sollte jetzt funktionieren

3. **Teste Group Check:**
   - Gehe zu "Group Check" im Menü
   - Teste mit einigen Telegram Gruppen

## 🚨 Wichtige Hinweise

- **RLS Policies:** Alle Tabellen haben Row Level Security aktiviert
- **Service Role Key:** Wird nur in Netlify Functions verwendet
- **Anon Key:** Wird im Frontend verwendet
- **Authentication:** Muss noch konfiguriert werden

## 📞 Support

Bei Problemen:
1. Überprüfe die Supabase Logs
2. Stelle sicher, dass alle Tabellen erstellt wurden
3. Teste die Verbindung mit `test-connection.js`

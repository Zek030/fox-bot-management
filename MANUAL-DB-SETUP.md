# 🗄️ Manuelles Supabase Database Setup

## 📋 Schritt-für-Schritt Anleitung

### 1. Gehe zu Supabase Dashboard
- Öffne [supabase.com](https://supabase.com)
- Melde dich an
- Wähle dein Projekt: `kjriwqxrgwuxyrepruep`

### 2. SQL Editor öffnen
- Klicke auf **SQL Editor** im linken Menü
- Klicke auf **New Query**

### 3. Schema ausführen
- Kopiere den gesamten Inhalt aus `setup-database.sql`
- Füge ihn in den SQL Editor ein
- Klicke auf **Run** (▶️)

### 4. Überprüfung
Nach der Ausführung sollten folgende Tabellen existieren:
- `bots`
- `groups` 
- `messages`
- `sessions`
- `group_checks`

## 🔧 Alternative: Über Supabase Dashboard

### Schritt 1: Gehe zu SQL Editor
1. Öffne [supabase.com/dashboard](https://supabase.com/dashboard)
2. Wähle Projekt: `kjriwqxrgwuxyrepruep`
3. Klicke auf **SQL Editor** im linken Menü

### Schritt 2: Neue Query erstellen
1. Klicke auf **New Query**
2. Benenne die Query: "Fox Bot Management Schema"

### Schritt 3: SQL ausführen
1. Kopiere den Inhalt aus `setup-database.sql`
2. Füge ihn in den Editor ein
3. Klicke auf **Run**

### Schritt 4: Überprüfung
1. Gehe zu **Table Editor**
2. Überprüfe, ob alle Tabellen erstellt wurden:
   - `bots`
   - `groups`
   - `messages`
   - `sessions`
   - `group_checks`

## ✅ Nach dem Setup

### 1. Teste die Verbindung:
```bash
node test-connection.js
```

### 2. Überprüfe die Website:
- Gehe zu https://foxbot030.netlify.app
- Die App sollte jetzt vollständig funktionieren

### 3. Teste Group Check:
- Gehe zu "Group Check" im Menü
- Teste mit Telegram Gruppen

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
4. Überprüfe die RLS Policies

## 🔑 Database Password

Falls du das Database Password vergessen hast:
1. Gehe zu **Settings** > **Database**
2. Klicke auf **Reset Database Password**
3. Setze ein neues Passwort: `Sabine68!1`

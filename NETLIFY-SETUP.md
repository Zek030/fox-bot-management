# 🌐 Netlify Environment Variables Setup

## 📋 Umgebungsvariablen für Netlify Dashboard

Gehe zu deinem Netlify Dashboard und setze folgende Umgebungsvariablen:

### 1. Gehe zu Netlify Dashboard
- Öffne [app.netlify.com](https://app.netlify.com)
- Wähle deine Site aus
- Gehe zu **Site Settings** > **Environment Variables**

### 2. Füge diese Variablen hinzu:

#### Supabase Configuration
```
SUPABASE_URL = https://kjriwqxrgwuxyrepruep.supabase.co
SUPABASE_SERVICE_ROLE_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtqcml3cXhyZ3d1eHlyZXBydWVwIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjUwNzQ0NCwiZXhwIjoyMDcyMDgzNDQ0fQ.i1svJgxdDUtCSIaurXDsH3y3IlODURmvS9MBhFqLyJU
```

#### Telegram Bot Configuration
```
TELEGRAM_BOT_TOKEN = 7706547305:AAFaI89TuMI-_SBLNuAPavf4oXB6J-vZthw
```

#### Frontend Supabase (für React App)
```
REACT_APP_SUPABASE_URL = https://kjriwqxrgwuxyrepruep.supabase.co
REACT_APP_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtqcml3cXhyZ3d1eHlyZXBydWVwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY1MDc0NDQsImV4cCI6MjA3MjA4MzQ0NH0.9ckP31l2DcufaWY79ZWKRlFwWYY9kDgcskhm01Pscwo
```

#### Application Configuration
```
REACT_APP_BASE_URL = https://your-netlify-site.netlify.app
NODE_ENV = production
```

#### Database Configuration
```
DATABASE_URL = postgresql://postgres:Sabine68!1@db.kjriwqxrgwuxyrepruep.supabase.co:5432/postgres
```

## 🔧 Schritt-für-Schritt Anleitung

### Schritt 1: Netlify Dashboard öffnen
1. Gehe zu [app.netlify.com](https://app.netlify.com)
2. Melde dich an
3. Wähle deine Site aus (Site ID: `a8e3500a-a6f5-4951-901e-56da281f3285`)

### Schritt 2: Environment Variables finden
1. Klicke auf **Site Settings** (Zahnrad-Symbol)
2. Scrolle runter zu **Environment Variables**
3. Klicke auf **Add a variable**

### Schritt 3: Variablen hinzufügen
Füge jede Variable einzeln hinzu:

1. **Key:** `SUPABASE_URL`
   **Value:** `https://kjriwqxrgwuxyrepruep.supabase.co`

2. **Key:** `SUPABASE_SERVICE_ROLE_KEY`
   **Value:** `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtqcml3cXhyZ3d1eHlyZXBydWVwIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjUwNzQ0NCwiZXhwIjoyMDcyMDgzNDQ0fQ.i1svJgxdDUtCSIaurXDsH3y3IlODURmvS9MBhFqLyJU`

3. **Key:** `TELEGRAM_BOT_TOKEN`
   **Value:** `7706547305:AAFaI89TuMI-_SBLNuAPavf4oXB6J-vZthw`

4. **Key:** `REACT_APP_SUPABASE_URL`
   **Value:** `https://kjriwqxrgwuxyrepruep.supabase.co`

5. **Key:** `REACT_APP_SUPABASE_ANON_KEY`
   **Value:** `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtqcml3cXhyZ3d1eHlyZXBydWVwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY1MDc0NDQsImV4cCI6MjA3MjA4MzQ0NH0.9ckP31l2DcufaWY79ZWKRlFwWYY9kDgcskhm01Pscwo`

6. **Key:** `REACT_APP_BASE_URL`
   **Value:** `https://your-netlify-site.netlify.app` (ersetze mit deiner tatsächlichen Netlify URL)

7. **Key:** `NODE_ENV`
   **Value:** `production`

8. **Key:** `DATABASE_URL`
   **Value:** `postgresql://postgres:Sabine68!1@db.kjriwqxrgwuxyrepruep.supabase.co:5432/postgres`

### Schritt 4: Speichern
- Klicke für jede Variable auf **Save**
- Alle Variablen sollten jetzt in der Liste stehen

## ✅ Überprüfung

Nach dem Setzen der Variablen:

1. **Trigger einen neuen Deploy:**
   - Gehe zu **Deploys**
   - Klicke auf **Trigger deploy** > **Deploy site**

2. **Überprüfe die Logs:**
   - Schaue in die Build-Logs
   - Stelle sicher, dass keine Fehler auftreten

3. **Teste die Group Check Function:**
   - Gehe zu deiner live Site
   - Teste das Group Check Feature

## 🚨 Wichtige Hinweise

- **Sicherheit:** Die Service Role Key sollte nur in Server Functions verwendet werden
- **REACT_APP_ Prefix:** Nur Variablen mit `REACT_APP_` Prefix sind im Frontend verfügbar
- **Sensitive Data:** Telegram Bot Token und Service Role Key sind sensibel - teile sie nicht

## 📞 Support

Bei Problemen:
1. Überprüfe die Netlify Function Logs
2. Stelle sicher, dass alle Variablen korrekt gesetzt sind
3. Teste die Group Check Function lokal zuerst

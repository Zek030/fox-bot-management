# 🔒 Security Guidelines

## ⚠️ **WICHTIG: KEINE SENSIBLEN DATEN IM CODE!**

### 🚨 **Verboten:**
- ❌ **NIEMALS** API Keys im Code hardcoden
- ❌ **NIEMALS** Tokens im Repository committen
- ❌ **NIEMALS** Passwörter im Code speichern
- ❌ **NIEMALS** Service Role Keys im Frontend verwenden

### ✅ **Erlaubt:**
- ✅ Environment Variables verwenden
- ✅ `.env.local` für lokale Entwicklung
- ✅ Netlify Dashboard für Production
- ✅ Supabase Dashboard für Database

## 🔐 **Environment Variables Setup**

### Lokale Entwicklung:
```bash
# Kopiere env.example zu .env.local
cp env.example .env.local

# Fülle die Werte aus
REACT_APP_SUPABASE_URL=your_url
REACT_APP_SUPABASE_ANON_KEY=your_key
```

### Production (Netlify):
1. Gehe zu Netlify Dashboard
2. Site Settings > Environment Variables
3. Füge alle Variablen hinzu

## 🛡️ **Supabase Security**

### Frontend (Anon Key):
```javascript
// ✅ RICHTIG - Nur Anon Key im Frontend
const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

### Backend (Service Role Key):
```javascript
// ✅ RICHTIG - Service Role Key nur in Netlify Functions
const supabase = createClient(supabaseUrl, supabaseServiceKey)
```

## 🔄 **Key Rotation**

### Bei Kompromittierung:
1. **SOFORT** alle Keys rotieren
2. Supabase Dashboard > Settings > API
3. Neue Keys generieren
4. Environment Variables aktualisieren
5. Alte Keys widerrufen

## 📋 **Checklist**

### Vor jedem Commit:
- [ ] Keine API Keys im Code
- [ ] Keine Tokens im Code
- [ ] `.env.local` in `.gitignore`
- [ ] Nur `env.example` im Repository

### Bei Deployment:
- [ ] Environment Variables in Netlify gesetzt
- [ ] Service Role Key nur im Backend
- [ ] RLS Policies aktiviert
- [ ] HTTPS erzwungen

## 🚨 **Emergency Response**

### Bei Security Breach:
1. **SOFORT** alle Keys rotieren
2. Repository auf private setzen
3. Security Audit durchführen
4. Benutzer informieren
5. Incident Report erstellen

---

**🔒 Sicherheit ist oberste Priorität!**

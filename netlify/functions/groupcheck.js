const { createClient } = require('@supabase/supabase-js');

// Supabase Client mit Service Role Key (nur für Server Functions)
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Telegram Bot Token für API-Aufrufe
const telegramBotToken = process.env.TELEGRAM_BOT_TOKEN;

// Hilfsfunktion zum Extrahieren des Gruppennamens
function extractGroupName(input) {
  // Entferne Leerzeichen
  input = input.trim();
  
  // Handle verschiedene Formate
  if (input.startsWith('@')) {
    return input.substring(1);
  }
  
  if (input.startsWith('https://t.me/')) {
    return input.substring(13);
  }
  
  if (input.startsWith('t.me/')) {
    return input.substring(5);
  }
  
  // Entferne @ falls vorhanden
  if (input.includes('@')) {
    return input.split('@')[1];
  }
  
  return input;
}

// Hilfsfunktion zum Überprüfen einer Telegram-Gruppe
async function checkTelegramGroup(groupName) {
  try {
    if (!telegramBotToken) {
      return {
        status: 'error',
        reason: 'Telegram Bot Token nicht konfiguriert'
      };
    }

    const cleanName = extractGroupName(groupName);
    
    // Versuche die Gruppe über Telegram Bot API zu überprüfen
    const response = await fetch(`https://api.telegram.org/bot${telegramBotToken}/getChat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: `@${cleanName}`
      })
    });

    if (response.ok) {
      const data = await response.json();
      if (data.ok) {
        return {
          status: 'available',
          reason: 'Gruppe gefunden und zugänglich'
        };
      }
    }

    // Fallback: Versuche HTTP-Request an t.me
    try {
      const tmeResponse = await fetch(`https://t.me/${cleanName}`, {
        method: 'HEAD',
        redirect: 'follow'
      });
      
      if (tmeResponse.ok) {
        return {
          status: 'available',
          reason: 'Gruppe über t.me erreichbar'
        };
      }
    } catch (tmeError) {
      console.log(`t.me check failed for ${cleanName}:`, tmeError.message);
    }

    return {
      status: 'unavailable',
      reason: 'Gruppe nicht gefunden oder nicht zugänglich'
    };

  } catch (error) {
    console.error(`Error checking group ${groupName}:`, error);
    return {
      status: 'error',
      reason: `Fehler beim Überprüfen: ${error.message}`
    };
  }
}

// Hilfsfunktion zum Überprüfen einer HTTP-URL
async function checkHttpUrl(url) {
  try {
    const response = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      timeout: 10000
    });
    
    if (response.ok) {
      return {
        status: 'available',
        reason: 'URL erreichbar'
      };
    } else {
      return {
        status: 'unavailable',
        reason: `HTTP ${response.status}: ${response.statusText}`
      };
    }
  } catch (error) {
    return {
      status: 'unavailable',
      reason: `Verbindungsfehler: ${error.message}`
    };
  }
}

// Hauptfunktion zum Überprüfen einer Gruppe
async function checkGroup(group) {
  const cleanGroup = group.trim();
  if (!cleanGroup) return null;

  const now = new Date().toISOString();
  
  // Bestimme den Typ der Gruppe
  if (cleanGroup.startsWith('http://') || cleanGroup.startsWith('https://')) {
    const result = await checkHttpUrl(cleanGroup);
    return {
      group: cleanGroup,
      status: result.status,
      reason: result.reason,
      lastChecked: now
    };
  } else {
    const result = await checkTelegramGroup(cleanGroup);
    return {
      group: cleanGroup,
      status: result.status,
      reason: result.reason,
      lastChecked: now
    };
  }
}

// Speichere Ergebnisse in Supabase (optional)
async function saveResultsToSupabase(results) {
  try {
    if (!supabaseUrl || !supabaseServiceKey) {
      console.log('Supabase nicht konfiguriert, überspringe Speicherung');
      return;
    }

    const { error } = await supabase
      .from('group_checks')
      .insert(results.map(result => ({
        group_name: result.group,
        status: result.status,
        reason: result.reason,
        checked_at: result.lastChecked
      })));

    if (error) {
      console.error('Fehler beim Speichern in Supabase:', error);
    } else {
      console.log(`${results.length} Ergebnisse in Supabase gespeichert`);
    }
  } catch (error) {
    console.error('Fehler beim Speichern:', error);
  }
}

// Netlify Function Handler
exports.handler = async (event, context) => {
  // CORS Headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
  };

  // Handle OPTIONS request (CORS preflight)
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: ''
    };
  }

  // Nur POST requests erlauben
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  try {
    // Parse request body
    const body = JSON.parse(event.body || '{}');
    const { groups } = body;

    if (!groups || !Array.isArray(groups) || groups.length === 0) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ 
          error: 'Keine Gruppen angegeben oder ungültiges Format' 
        })
      };
    }

    // Überprüfe alle Gruppen parallel
    const checkPromises = groups.map(checkGroup);
    const results = await Promise.all(checkPromises);
    
    // Filtere null Ergebnisse heraus
    const validResults = results.filter(result => result !== null);

    // Speichere Ergebnisse in Supabase (optional)
    if (validResults.length > 0) {
      await saveResultsToSupabase(validResults);
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        results: validResults,
        total: validResults.length
      })
    };

  } catch (error) {
    console.error('Function error:', error);
    
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: 'Interner Server Fehler',
        message: error.message
      })
    };
  }
};

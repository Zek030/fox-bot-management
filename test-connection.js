// Test Supabase Connection
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://kjriwqxrgwuxyrepruep.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtqcml3cXhyZ3d1eHlyZXBydWVwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY1MDc0NDQsImV4cCI6MjA3MjA4MzQ0NH0.9ckP31l2DcufaWY79ZWKRlFwWYY9kDgcskhm01Pscwo';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testConnection() {
  try {
    console.log('Testing Supabase connection...');
    
    // Test basic connection
    const { data, error } = await supabase.from('bots').select('*').limit(1);
    
    if (error) {
      console.log('Connection error:', error);
    } else {
      console.log('Connection successful!');
      console.log('Data:', data);
    }
  } catch (err) {
    console.log('Exception:', err);
  }
}

testConnection();

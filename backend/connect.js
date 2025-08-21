// supabaseClient.js
const dotenv = require("dotenv");
dotenv.config();

const { createClient } = require("@supabase/supabase-js");

// For server-side usage, use the service role key (full access). Keep it secret.
// For client/browser usage, use the anon key (restricted). Do NOT expose the service key in browser apps.
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;       // for frontend or limited server use
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY; // for privileged server-only tasks

if (!SUPABASE_URL) {
  throw new Error("Missing SUPABASE_URL in environment");
}

const supabase = createClient(
  SUPABASE_URL,
  // Choose which key to use. Typically on the server, prefer SERVICE_ROLE for admin jobs,
  // but if you only need RLS-respecting operations, use the ANON key.
  SUPABASE_SERVICE_ROLE_KEY || SUPABASE_ANON_KEY,
  {
    auth: {
      // Adjust as needed for server environments
      persistSession: false,
      autoRefreshToken: false,
    },
  }
);

module.exports = { supabase };
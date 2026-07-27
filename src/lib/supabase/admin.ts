import "server-only";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;

/**
 * Service-role client. Bypasses RLS entirely -- only ever import this
 * from server-only code (route handlers, server actions), and only for
 * operations that genuinely need elevated privileges (e.g. inviting a
 * new admin user). Never expose SUPABASE_SECRET_KEY to the browser.
 */
export function createAdminClient() {
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!secretKey) {
    throw new Error(
      "SUPABASE_SECRET_KEY is not set. Add it to .env.local (Project Settings -> Data API -> secret key)."
    );
  }
  return createSupabaseClient(supabaseUrl, secretKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

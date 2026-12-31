import "server-only";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { isValidAdminAuth } from "@/lib/admin/basic-auth";
import { getAdminClient } from "@/lib/supabase/admin";
import type { SupabaseClient } from "@supabase/supabase-js";

export async function isAdminRequest(): Promise<boolean> {
  return isValidAdminAuth((await headers()).get("authorization"));
}

/**
 * Service-role client for admin pages and their inline Server Actions.
 * Returns null when the request carries no valid admin credentials.
 */
export async function getVerifiedAdminClient(): Promise<SupabaseClient | null> {
  return (await isAdminRequest()) ? getAdminClient() : null;
}

/**
 * Helper used by every /api/admin/* route handler.
 * Returns the configured service-role client, or a 503 response when the
 * Supabase env vars are missing so deployments without a database don't
 * 500-storm the admin UI.
 *
 * `src/proxy.ts` already enforces HTTP Basic Auth, but it can be skipped
 * (matcher gaps, framework bugs), so the credentials are checked again here.
 */
export async function adminClientOrError(): Promise<
  | { ok: true; supabase: SupabaseClient }
  | { ok: false; response: NextResponse }
> {
  if (!(await isAdminRequest())) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }
  const supabase = getAdminClient();
  if (!supabase) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          error:
            "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and " +
            "SUPABASE_SERVICE_ROLE_KEY in your environment.",
        },
        { status: 503 },
      ),
    };
  }
  return { ok: true, supabase };
}

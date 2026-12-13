import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { supabasePublishableKey, supabaseUrl } from "@/lib/env";

// Keeps the Supabase session fresh: refreshes expired tokens and writes them back as cookies.
// It does not protect routes; permission checks happen in pages/actions and in RLS.
export async function proxy(request: NextRequest) {
  // Visitors without a Supabase cookie (most of them, and every bot) have no session to
  // refresh: skip the client and the auth call. Supabase cookies are named `sb-<ref>-auth-token`.
  const hasSession = request.cookies
    .getAll()
    .some(({ name }) => name.startsWith("sb-"));
  if (!hasSession) return NextResponse.next();

  let response = NextResponse.next({ request });

  const supabase = createServerClient(supabaseUrl, supabasePublishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }
        for (const [key, value] of Object.entries(headers)) {
          response.headers.set(key, value);
        }
      },
    },
  });

  // Do not put code between createServerClient and getClaims: it triggers the refresh.
  await supabase.auth.getClaims();

  return response;
}

export const config = {
  // Everything except static files, images and the app icons / launch screens / manifest.
  matcher: [
    "/((?!_next/static|_next/image|icon/|apple-icon|splash/|manifest.webmanifest|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico)$).*)",
  ],
};

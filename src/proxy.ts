import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isValidAdminAuth } from "@/lib/admin/basic-auth";

export function proxy(request: NextRequest) {
  const url = request.nextUrl;
  const ref = url.searchParams.get('ref');

  // 1. Affiliate ref tracking (runs on all non-static paths)
  if (ref) {
    const target = url.clone();
    target.searchParams.delete('ref');
    const response = NextResponse.redirect(target);
    response.cookies.set('jg_ref', ref, {
      path: '/',
      maxAge: 60 * 60 * 24 * 30, // 30 days
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    });
    return response;
  }

  // 2. Admin Authentication (only on /admin and /api/admin)
  if (url.pathname.startsWith('/admin') || url.pathname.startsWith('/api/admin')) {
    // Browser mengirim Basic Auth otomatis, jadi permintaan tulis dari situs
    // lain harus ditolak (CSRF).
    const site = request.headers.get('sec-fetch-site');
    if (!['GET', 'HEAD'].includes(request.method) && site && site !== 'same-origin') {
      return new NextResponse('Forbidden', { status: 403 });
    }

    const user = process.env.ADMIN_BASIC_AUTH_USER;
    const pass = process.env.ADMIN_BASIC_AUTH_PASSWORD;

    if (!user || !pass) {
      return new NextResponse(
        "Admin dashboard is not configured. Set ADMIN_BASIC_AUTH_USER and " +
          "ADMIN_BASIC_AUTH_PASSWORD environment variables.",
        { status: 503 },
      );
    }

    if (isValidAdminAuth(request.headers.get("authorization"))) {
      return NextResponse.next();
    }

    return new NextResponse("Authentication required", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="Juragan Grosir Admin", charset="UTF-8"',
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Admin selalu dijaga, termasuk alamat yang memuat ekstensi file (.png, .js).
    '/admin/:path*',
    '/api/admin/:path*',
    // Apply to all paths except static assets
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
  ],
};

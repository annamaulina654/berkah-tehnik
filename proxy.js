import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

// US-06: lapisan pertama proteksi halaman /admin.
// Lapisan kedua: requireAdmin() di setiap halaman admin dan Server Action.
export async function proxy(request) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(daftarCookie) {
          // Tulis cookie yang diperbarui ke request (untuk halaman) dan ke response (untuk browser).
          daftarCookie.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          daftarCookie.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // getUser() memeriksa token ke Supabase Auth sekaligus memperbarui sesi yang hampir habis.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Panggilan Server Action dibiarkan lewat: setiap aksi memeriksa login sendiri lewat requireAdmin().
  if (request.headers.has("next-action")) {
    return response;
  }

  const { pathname } = request.nextUrl;
  const halamanLogin = pathname === "/admin/login";

  if (!user && !halamanLogin) {
    return alihkan(request, response, "/admin/login");
  }
  if (user && halamanLogin) {
    return alihkan(request, response, "/admin/ringkasan");
  }

  return response;
}

// Redirect sambil membawa cookie sesi yang baru diperbarui.
function alihkan(request, response, tujuan) {
  const redirect = NextResponse.redirect(new URL(tujuan, request.url));
  response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
  return redirect;
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};

import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req) {
  const { pathname } = req.nextUrl;

  console.log("✅ Middleware running for path:", pathname);

  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  console.log("🔑 NextAuth token:", token);

  // Protect dashboard/add-product
  if (pathname.startsWith("/dashboard/add-product") && !token) {
    console.log("⛔ Not authenticated → redirecting to /login");
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Prevent logged-in users from seeing login page
  if (pathname === "/login" && token) {
    console.log("🔄 Already logged in → redirecting to /");
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/login", "/dashboard/:path*"],
};

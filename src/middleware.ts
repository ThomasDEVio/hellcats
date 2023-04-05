import { NextRequest, NextResponse } from "next/server";
const isPasswordEnabled = !!process.env.PASSWORD_PROTECT;
export async function middleware(req: NextRequest) {
  const isLoggedIn = req.cookies.has("login");
  const isPathPasswordLogin = req.nextUrl.pathname.startsWith(`/admin_protected/login`);
  if (isPasswordEnabled && !isLoggedIn && !isPathPasswordLogin) {
    return NextResponse.redirect(new URL(`${process.env.NEXT_PUBLIC_PREFIX}/admin_protected/login`, req.url));
  }
  return NextResponse.next();
}
export const config = {
  //return config for the middleware from nextjs
  //match only the path that starts with /admin_protected
  matcher: ["/admin_protected/:path*"],
};

import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
export function middleware(request: NextRequest) {
  const userCookie = request.cookies.get('user')
  const { pathname } = request.nextUrl
 
  // If user is not logged in and is trying to access a protected route,
  // redirect them to the login page.
  if (!userCookie && !['/login', '/signup', '/'].includes(pathname)) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
 
  // If user is logged in and tries to access login, signup, or the root page,
  // redirect them to the dashboard.
  if (userCookie && ['/login', '/signup', '/'].includes(pathname)) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }
 
  return NextResponse.next()
}
 
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}

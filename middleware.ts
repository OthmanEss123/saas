import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Mock user roles - in real app, this would come from your auth system
type UserRole = "Owner" | "Admin" | "Manager" | "Collaborateur" | "Comptable"

interface User {
  id: string
  email: string
  role: UserRole
  isAuthenticated: boolean
}

// Mock function to get user from request - replace with your auth logic
function getUserFromRequest(request: NextRequest): User | null {
  // In a real app, you would:
  // 1. Get the session token from cookies
  // 2. Verify the token
  // 3. Return user data

  // For demo purposes, we'll simulate an authenticated admin user
  const isLoggedIn = request.cookies.get("auth-token")?.value === "demo-token"

  if (isLoggedIn) {
    return {
      id: "1",
      email: "admin@oncree.com",
      role: "Admin",
      isAuthenticated: true,
    }
  }

  return null
}

// Route permissions by role
const routePermissions: Record<string, UserRole[]> = {
  "/dashboard": ["Owner", "Admin", "Manager", "Collaborateur", "Comptable"],
  "/customers": ["Owner", "Admin", "Manager", "Collaborateur"],
  "/projects": ["Owner", "Admin", "Manager", "Collaborateur"],
  "/quotes": ["Owner", "Admin", "Manager", "Collaborateur"],
  "/invoices": ["Owner", "Admin", "Manager", "Comptable"],
  "/items": ["Owner", "Admin", "Manager"],
  "/timesheets": ["Owner", "Admin", "Manager", "Collaborateur"],
  "/reports": ["Owner", "Admin", "Manager"],
  "/team": ["Owner", "Admin"],
  "/settings": ["Owner", "Admin"],
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Skip middleware for auth pages and static files
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/forgot-password") ||
    pathname.startsWith("/reset-password") ||
    pathname.startsWith("/onboarding") ||
    pathname === "/"
  ) {
    return NextResponse.next()
  }

  const user = getUserFromRequest(request)

  // Skip authentication check - allow direct access to dashboard
  // if (!user?.isAuthenticated) {
  //   return NextResponse.redirect(new URL("/login", request.url))
  // }

  // Skip role-based permissions check - allow access to all pages
  // const allowedRoles = routePermissions[pathname]
  // if (allowedRoles && !allowedRoles.includes(user.role)) {
  //   // Redirect to dashboard if user doesn't have permission
  //   return NextResponse.redirect(new URL("/dashboard", request.url))
  // }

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
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
}

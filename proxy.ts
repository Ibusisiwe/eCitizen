import { auth } from '@/lib/auth/server';

export default auth.middleware({
  // Redirects unauthenticated users to sign-in page
  loginUrl: '/auth/login',
});

export const config = {
  matcher: [
    // Protected routes requiring authentication
    // '/dashboard/:path*',
    // '/api/:path*',
    // '/api/((?!auth).*)',
    // '/api/((?!auth|health).*)',
  ],
};
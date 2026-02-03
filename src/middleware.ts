import NextAuth from 'next-auth';
import { authConfig } from './auth.config';

const { auth } = NextAuth(authConfig);

export default auth((req) => {
    const isLoggedIn = !!req.auth;
    const isAuthRoute = req.nextUrl.pathname.startsWith('/login') || req.nextUrl.pathname.startsWith('/signup');
    const isApiRoute = req.nextUrl.pathname.startsWith('/api');
    const isAdminRoute = req.nextUrl.pathname.startsWith('/admin');
    const isPublicRoute = req.nextUrl.pathname === '/' || req.nextUrl.pathname.startsWith('/forgot-password');

    if (isApiRoute) return null;

    if (isAuthRoute) {
        if (isLoggedIn) {
            return Response.redirect(new URL('/dashboard', req.nextUrl));
        }
        return null;
    }

    if (isAdminRoute) {
         if (!isLoggedIn) {
             return Response.redirect(new URL('/login', req.nextUrl));
         }
         if (req.auth?.user?.role !== 'ADMIN') {
             return Response.redirect(new URL('/dashboard', req.nextUrl));
         }
         return null;
    }

    if (!isLoggedIn && !isPublicRoute) {
        return Response.redirect(new URL('/login', req.nextUrl));
    }

    return null;
});

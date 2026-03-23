import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export default function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Proxy /api requests to the backend server (Bypass CORS and collision)
    if (pathname.startsWith('/api')) {
        const targetPath = pathname.replace(/^\/api/, '');
        const targetUrl = new URL(`http://localhost:3000${targetPath}`, request.url);
        // Preserve query parameters
        targetUrl.search = request.nextUrl.search;
        return NextResponse.rewrite(targetUrl, {
            request: {
                headers: new Headers(request.headers),
            },
        });
    }

    // Proxy /auth requests (fallback for direct calls)
    if (pathname.startsWith('/auth')) {
        return NextResponse.rewrite(new URL(`http://localhost:3000${pathname}`, request.url), {
            request: {
                headers: new Headers(request.headers),
            },
        });
    }

    // Real Session Check (Checking for token in cookies or localStorage isn't possible in middleware easily, 
    // but we can check if the 'token' cookie exists)
    const token = request.cookies.get('token')?.value;
    const isAuthenticated = !!token;

    const isPlatformRoute = pathname.startsWith('/platform');
    const isTenantRoute = pathname.startsWith('/tenant');

    if ((isPlatformRoute || isTenantRoute) && !isAuthenticated) {
        const loginPath = isPlatformRoute ? '/platform-login' : '/tenant-login';
        return NextResponse.redirect(new URL(loginPath, request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/platform/:path*', '/tenant/:path*', '/api/:path*', '/auth/:path*'],
};

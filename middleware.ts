import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export default function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Proxy /api and /auth requests to the backend server (on port 3001)
    if (pathname.startsWith('/api') || pathname.startsWith('/auth')) {
        // Ensure backend always sees the /api prefix
        const backendPath = pathname.startsWith('/api') ? pathname : `/api${pathname}`;
        const targetUrl = new URL(`http://localhost:3005${backendPath}`, request.url);
        
        targetUrl.search = request.nextUrl.search;
        return NextResponse.rewrite(targetUrl, {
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

import { redirect } from 'next/navigation';

export async function requirePlatformAdmin() {
    const session = null; // Replace with actual session fetching logic
    if (!session) {
        redirect('/platform-login');
    }

    // Check if user has platform admin role
    const isPlatformAdmin = false;
    if (!isPlatformAdmin) {
        redirect('/403');
    }

    return session;
}

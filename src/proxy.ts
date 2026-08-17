import { auth } from './auth';

export const proxy = auth((req) => {
  const { nextUrl } = req;
  const isAuthenticated = !!req.auth;

  const isAdminPage = nextUrl.pathname.startsWith('/admin');
  const isAdminApi = nextUrl.pathname.startsWith('/api/admin');

  if (isAdminPage || isAdminApi) {
    // Publicly allow /admin/login, but redirect to /admin if already logged in
    if (nextUrl.pathname === '/admin/login') {
      if (isAuthenticated) {
        return Response.redirect(new URL('/admin', nextUrl.origin));
      }
      return null;
    }

    if (!isAuthenticated) {
      if (isAdminApi) {
        return Response.json(
          { error: 'Unauthorized access.' },
          { status: 401 }
        );
      }
      const loginUrl = new URL('/admin/login', nextUrl.origin);
      loginUrl.searchParams.set('callbackUrl', nextUrl.pathname);
      return Response.redirect(loginUrl);
    }
  }

  return null;
});

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*'],
};

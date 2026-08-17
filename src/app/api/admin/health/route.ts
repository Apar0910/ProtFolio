import { auth } from '@/auth';

export async function GET() {
  const session = await auth();

  // Double check credentials server-side inside API handler
  if (!session || !session.user || session.user.email !== process.env.ADMIN_EMAIL) {
    return Response.json(
      { error: 'Unauthorized access.' },
      { status: 401 }
    );
  }

  return Response.json(
    {
      status: 'healthy',
      authenticated: true,
      user: session.user.email,
    },
    { status: 200 }
  );
}

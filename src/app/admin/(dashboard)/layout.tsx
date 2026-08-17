import React from 'react';
import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import AdminLayoutClient from '@/components/admin/AdminLayoutClient';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default async function AdminLayout({ children }: AdminLayoutProps) {
  // 1. Enforce server-side authentication check
  const session = await auth();
  
  if (!session || !session.user?.email || session.user.email !== process.env.ADMIN_EMAIL) {
    redirect('/admin/login');
  }

  // 2. Render client layout shell passing the dynamic authenticated user identity
  return (
    <AdminLayoutClient email={session.user.email}>
      {children}
    </AdminLayoutClient>
  );
}

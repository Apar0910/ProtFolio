'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavItem {
  name: string;
  href: string;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

export const navigationGroups: NavGroup[] = [
  {
    title: 'Dashboard',
    items: [
      { name: 'Dashboard', href: '/admin' }
    ]
  },
  {
    title: 'Content',
    items: [
      { name: 'Profile', href: '/admin/profile' },
      { name: 'Projects', href: '/admin/projects' },
      { name: 'AuRoneX Lab', href: '/admin/lab' },
      { name: 'Services', href: '/admin/services' },
      { name: 'Experience', href: '/admin/experience' },
      { name: 'Education', href: '/admin/education' },
      { name: 'Achievements & Certs', href: '/admin/certifications' }
    ]
  },
  {
    title: 'Taxonomy',
    items: [
      { name: 'Skills', href: '/admin/skills' },
      { name: 'Skill Categories', href: '/admin/skill-categories' },
      { name: 'Technologies', href: '/admin/technologies' }
    ]
  },
  {
    title: 'Proof',
    items: [
      { name: 'Testimonials', href: '/admin/testimonials' },
      { name: 'Media Library', href: '/admin/media' }
    ]
  },
  {
    title: 'Engagement',
    items: [
      { name: 'Contact Inquiries', href: '/admin/inquiries' },
      { name: 'Social Links', href: '/admin/social-links' }
    ]
  },
  {
    title: 'System',
    items: [
      { name: 'Site Settings', href: '/admin/settings' }
    ]
  }
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-slate-900 bg-[#12161a] py-6 flex flex-col font-sans select-none overflow-y-auto">
      {/* Brand Header */}
      <div className="px-6 mb-8">
        <Link href="/admin" className="font-mono text-base font-bold tracking-wider text-slate-200 uppercase">
          AuRoneX <span className="text-teal-400 font-sans font-light">CMS</span>
        </Link>
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 px-4 space-y-6">
        {navigationGroups.map((group) => (
          <div key={group.title} className="space-y-1">
            <h3 className="px-2 text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase">
              {group.title}
            </h3>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`group flex items-center rounded-lg px-2.5 py-1.5 text-xs font-medium tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-teal-500/50 ${
                        isActive
                          ? 'bg-teal-500/10 text-teal-400 border border-teal-500/20'
                          : 'text-slate-400 border border-transparent hover:bg-slate-800/40 hover:text-slate-200'
                      }`}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}

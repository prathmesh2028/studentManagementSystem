'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Users,
  Book,
  ClipboardCheck,
  GraduationCap,
  BookOpen,
  Folder,
  Settings,
  LogOut,
  Sparkles,
} from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const commonLinks = [
  { href: '/materials', icon: Folder, label: 'Materials', roles: ['student', 'teacher'] },
  { href: '/ai-tools', icon: Sparkles, label: 'AI Tools', roles: ['student', 'teacher'] },
];

const navLinks = {
  student: [
    { href: '/student', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/student/grades', icon: GraduationCap, label: 'Grades' },
  ],
  teacher: [
    { href: '/teacher', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/teacher/attendance', icon: ClipboardCheck, label: 'Attendance' },
    { href: '/teacher/grades', icon: BookOpen, label: 'Gradebook' },
  ],
  admin: [
    { href: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/admin/students', icon: Users, label: 'Students' },
    { href: '/admin/teachers', icon: Users, label: 'Teachers' },
    { href: '/admin/courses', icon: Book, label: 'Courses' },
  ],
};

const Logo = () => (
  <Link href="/" className="flex items-center gap-2 font-bold text-lg text-primary-foreground">
    <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center">
       <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M2 7L12 12L22 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 22V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    </div>
    <span className="group-data-[collapsible=icon]:hidden text-foreground">CampusConnect</span>
  </Link>
);

export function MainSidebar() {
  const pathname = usePathname();
  const role = (pathname.split('/')[1] || 'student') as 'student' | 'teacher' | 'admin';

  const roleLinks = navLinks[role] || [];
  const activeLinks = [
    ...roleLinks,
    ...commonLinks.filter(link => link.roles.includes(role)),
  ];

  // Adjust href for common links
  const finalLinks = activeLinks.map(link => ({
    ...link,
    href: link.roles ? `/${role}${link.href}` : link.href,
  }))

  return (
    <>
      <SidebarHeader className="p-4 bg-sidebar">
        <Logo />
      </SidebarHeader>
      <Separator />
      <SidebarContent className="p-4">
        <SidebarMenu>
          {finalLinks.map((link) => (
            <SidebarMenuItem key={link.href}>
              <Link href={link.href} legacyBehavior passHref>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === link.href}
                  tooltip={{ children: link.label }}
                >
                  <a>
                    <link.icon />
                    <span>{link.label}</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <Separator />
      <SidebarFooter className="p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip={{children: "Settings"}}>
              <Settings />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/" legacyBehavior passHref>
              <SidebarMenuButton tooltip={{children: "Log Out"}}>
                <a>
                  <LogOut />
                  <span>Log Out</span>
                </a>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}

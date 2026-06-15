"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  User, 
  FileText, 
  Map, 
  Lightbulb, 
  Users, 
  Building2, 
  AlertTriangle, 
  BarChart3, 
  Settings,
  LogOut,
  Sparkles,
  Target,
  MessageSquare,
  Bell
} from "lucide-react";
import { signOut } from "next-auth/react";
import { Role } from "@prisma/client";

interface SidebarProps {
  role: Role;
}

const studentLinks = [
  { href: "/student/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/student/profile", label: "360° Profile", icon: User },
  { href: "/student/resume", label: "Resume Intelligence", icon: FileText },
  { href: "/student/skill-gap", label: "Skill Gap Analysis", icon: Target },
  { href: "/student/roadmap", label: "Career Roadmap", icon: Map },
  { href: "/student/interview-prep", label: "Interview Prep", icon: MessageSquare },
  { href: "/student/notifications", label: "Notifications", icon: Bell },
  { href: "/student/insights", label: "Career Insights", icon: Lightbulb },
];

const officerLinks = [
  { href: "/officer/dashboard", label: "Executive Dashboard", icon: LayoutDashboard },
  { href: "/officer/students", label: "Student Directory", icon: Users },
  { href: "/officer/departments", label: "Departments", icon: Building2 },
  { href: "/officer/at-risk", label: "At-Risk Students", icon: AlertTriangle },
  { href: "/officer/analytics", label: "Analytics", icon: BarChart3 },
];

const adminLinks = [
  { href: "/admin/dashboard", label: "Admin Overview", icon: LayoutDashboard },
  { href: "/admin/users", label: "User Management", icon: Users },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();
  
  const links = role === Role.STUDENT ? studentLinks 
    : role === Role.PLACEMENT_OFFICER ? officerLinks 
    : adminLinks;

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-zinc-800 bg-zinc-950 flex flex-col">
      {/* Logo */}
      <div className="flex h-16 items-center border-b border-zinc-800 px-6 py-2">
        <Image src="/CareerOS.png" alt="CareerOS Logo" width={140} height={40} className="object-contain" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-6">
        {links.map((link) => {
          const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "text-white"
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeSidebarItem"
                  className="absolute inset-0 rounded-lg bg-brand-600/10 border border-brand-500/20"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <link.icon className={`relative z-10 h-4 w-4 ${isActive ? "text-brand-400" : "text-zinc-500 group-hover:text-zinc-300"}`} />
              <span className="relative z-10">{link.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer / Logout */}
      <div className="border-t border-zinc-800 p-4">
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-rose-400"
        >
          <LogOut className="h-4 w-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
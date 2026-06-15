"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, Search, ChevronDown, UserCircle, ArrowRight } from "lucide-react";
import { Role } from "@prisma/client";

interface TopNavProps {
  userName: string;
  role: Role;
}

export function TopNav({ userName, role }: TopNavProps) {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const [notifications, setNotifications] = useState([
    { id: 1, title: "Readiness Score Updated", message: "Your score increased by 5 points!", time: "2h ago", unread: true },
    { id: 2, title: "New Recommendation", message: "Complete AWS Cloud Practitioner certification.", time: "1d ago", unread: true },
    { id: 3, title: "Resume Analysis", message: "Your latest resume scored 88/100 on ATS.", time: "2d ago", unread: false },
  ]);

  const unreadCount = notifications.filter(n => n.unread).length;

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-zinc-800 bg-zinc-950/80 px-6 backdrop-blur-xl">
      {/* Search */}
      <div className="flex items-center gap-4 flex-1 max-w-md">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder={`Search ${role === Role.STUDENT ? "skills, projects..." : "students, departments..."}`}
            className="w-full rounded-lg border border-zinc-800 bg-zinc-900/50 py-2 pl-10 pr-4 text-sm text-zinc-200 placeholder-zinc-500 outline-none transition-all focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/20"
          />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className="relative rounded-lg p-2 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500"></span>
              </span>
            )}
          </button>

          <AnimatePresence>
            {isNotificationsOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-2 w-80 rounded-xl border border-zinc-800 bg-zinc-900 shadow-2xl ring-1 ring-black/5"
              >
                <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">
                  <h3 className="text-sm font-semibold text-white">Notifications</h3>
                  <button onClick={handleMarkAllRead} className="text-xs text-brand-400 hover:text-brand-300">Mark all as read</button>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`border-b border-zinc-800/50 px-4 py-3 transition-colors hover:bg-zinc-800/50 ${
                        notif.unread ? "bg-brand-500/5" : ""
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-medium text-zinc-200">{notif.title}</p>
                        {notif.unread && <span className="h-2 w-2 shrink-0 rounded-full bg-brand-500 mt-1.5" />}
                      </div>
                      <p className="mt-1 text-xs text-zinc-400">{notif.message}</p>
                      <p className="mt-1.5 text-[10px] uppercase tracking-wider text-zinc-500">{notif.time}</p>
                    </div>
                  ))}
                </div>
                <Link href="/student/notifications" className="flex items-center justify-center gap-2 w-full py-3 text-xs font-semibold text-brand-400 hover:text-brand-300 hover:bg-zinc-800/50 transition-colors border-t border-zinc-800">
                  View All Notifications
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3 border-l border-zinc-800 pl-4">
          <div className="flex flex-col items-end">
            <span className="text-sm font-medium text-zinc-200">{userName}</span>
            <span className="text-xs text-zinc-500 capitalize">{role.replace("_", " ")}</span>
          </div>
          <button className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-700 bg-zinc-800 text-zinc-300 transition-colors hover:bg-zinc-700 hover:text-white">
            <UserCircle className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, CheckCircle2, AlertTriangle, TrendingUp, FileText, Target, X, Check } from "lucide-react";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "RISK" | "RECOMMENDATION" | "SCORE_DROP" | "RESUME_UPDATE" | "ACHIEVEMENT";
  isRead: boolean;
  timestamp: string;
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    title: "Readiness Score Increased",
    message: "Great job! Your placement readiness score increased by 5 points after adding your new project.",
    type: "ACHIEVEMENT",
    isRead: false,
    timestamp: "2 hours ago",
  },
  {
    id: "2",
    title: "Skill Gap Detected",
    message: "You're missing 'System Design' for your target Full Stack Developer role. Check your Skill Gap Analysis.",
    type: "RECOMMENDATION",
    isRead: false,
    timestamp: "1 day ago",
  },
  {
    id: "3",
    title: "Resume ATS Score Drop",
    message: "Your latest resume version scored 12 points lower than the previous one. Review AI recommendations.",
    type: "SCORE_DROP",
    isRead: true,
    timestamp: "2 days ago",
  },
  {
    id: "4",
    title: "High Risk Alert",
    message: "Your profile completeness is below 50%. Complete your LinkedIn and GitHub links to improve visibility.",
    type: "RISK",
    isRead: true,
    timestamp: "3 days ago",
  },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications);

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getIcon = (type: Notification["type"]) => {
    switch (type) {
      case "ACHIEVEMENT": return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
      case "RECOMMENDATION": return <Target className="w-5 h-5 text-brand-400" />;
      case "SCORE_DROP": return <TrendingUp className="w-5 h-5 text-rose-400 rotate-180" />;
      case "RISK": return <AlertTriangle className="w-5 h-5 text-amber-400" />;
      case "RESUME_UPDATE": return <FileText className="w-5 h-5 text-purple-400" />;
      default: return <Bell className="w-5 h-5 text-zinc-400" />;
    }
  };

  const getBorderColor = (type: Notification["type"]) => {
    switch (type) {
      case "ACHIEVEMENT": return "border-emerald-500/20 bg-emerald-500/5";
      case "RECOMMENDATION": return "border-brand-500/20 bg-brand-500/5";
      case "SCORE_DROP": return "border-rose-500/20 bg-rose-500/5";
      case "RISK": return "border-amber-500/20 bg-amber-500/5";
      case "RESUME_UPDATE": return "border-purple-500/20 bg-purple-500/5";
      default: return "border-zinc-800 bg-zinc-900/50";
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
            <Bell className="w-8 h-8 text-brand-400" />
            Notifications
          </h1>
          <p className="text-zinc-400 mt-1">Stay updated on your employability metrics and AI recommendations.</p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
          >
            <Check className="w-4 h-4" />
            Mark All as Read
          </button>
        )}
      </div>

      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {notifications.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-12 text-center"
            >
              <Bell className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">All Caught Up!</h3>
              <p className="text-zinc-400">You have no new notifications at this time.</p>
            </motion.div>
          ) : (
            notifications.map((notif) => (
              <motion.div
                key={notif.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
                className={`glass-card p-5 flex items-start gap-4 transition-all duration-300 ${
                  !notif.isRead ? "border-l-4 border-l-brand-500" : ""
                } ${getBorderColor(notif.type)}`}
              >
                <div className="shrink-0 mt-1">{getIcon(notif.type)}</div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className={`text-sm font-semibold ${!notif.isRead ? "text-white" : "text-zinc-300"}`}>
                      {notif.title}
                    </h3>
                    <span className="text-xs text-zinc-500 whitespace-nowrap">{notif.timestamp}</span>
                  </div>
                  <p className="text-sm text-zinc-400 mt-1 leading-relaxed">{notif.message}</p>
                  
                  <div className="flex items-center gap-3 mt-3">
                    {!notif.isRead && (
                      <button
                        onClick={() => markAsRead(notif.id)}
                        className="text-xs font-medium text-brand-400 hover:text-brand-300 transition-colors flex items-center gap-1"
                      >
                        <Check className="w-3 h-3" /> Mark as read
                      </button>
                    )}
                    <button className="text-xs font-medium text-zinc-500 hover:text-zinc-300 transition-colors">
                      View Details
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => deleteNotification(notif.id)}
                  className="shrink-0 p-1.5 hover:bg-zinc-800 rounded-lg text-zinc-500 hover:text-rose-400 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
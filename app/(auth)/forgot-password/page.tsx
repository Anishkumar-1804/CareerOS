"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Loader2, CheckCircle2, ArrowLeft } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isPending, startTransition] = useTransition();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSubmitted(true);
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md mx-auto"
    >
      <Link href="/login" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" />
        Back to Login
      </Link>

      {!isSubmitted ? (
        <>
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white">Reset Password</h2>
            <p className="mt-2 text-sm text-zinc-400">
              Enter your email address and we'll send you a link to reset your password.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-space-950/50 py-2.5 pl-10 pr-4 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:ring-2 focus:ring-cosmic-purple/30 focus:border-cosmic-purple/50 transition-all"
                  placeholder="name@institution.edu"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full py-2.5 bg-gradient-to-r from-cosmic-purple to-cosmic-blue hover:from-cosmic-purple/90 hover:to-cosmic-blue/90 text-white text-sm font-semibold rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-cosmic-purple/50 disabled:opacity-50 disabled:cursor-not-allowed glow-purple"
            >
              {isPending ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending Link...
                </span>
              ) : (
                "Send Reset Link"
              )}
            </button>
          </form>
        </>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success/10 text-success mb-4">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Check Your Email</h3>
          <p className="text-sm text-zinc-400 mb-6">
            We've sent a password reset link to <span className="text-white font-medium">{email}</span>. 
            Please check your inbox and spam folder.
          </p>
          <Link 
            href="/login" 
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-space-800 hover:bg-space-700 text-white text-sm font-semibold rounded-xl transition-colors border border-white/10"
          >
            Return to Login
          </Link>
        </motion.div>
      )}
    </motion.div>
  );
}
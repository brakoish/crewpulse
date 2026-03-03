"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await signIn("email", { email, redirect: false });
    setSent(true);
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold mb-2 text-center">
          <span className="text-violet-400">Crew</span>Pulse
        </h1>
        {sent ? (
          <div className="mt-8 text-center p-8 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
            <div className="text-4xl mb-4">📬</div>
            <h2 className="text-xl font-semibold mb-2">Check your email</h2>
            <p className="text-zinc-400">We sent a magic link to <strong className="text-white">{email}</strong>. Click it to sign in.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 p-8 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
            <h2 className="text-xl font-semibold mb-6 text-center">Sign in with email</h2>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
              className="w-full px-4 py-3 rounded-lg bg-[var(--background)] border border-[var(--border)] text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500 mb-4"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-semibold transition"
            >
              Send Magic Link ✨
            </button>
            <p className="text-xs text-zinc-500 mt-4 text-center">No password needed. We&apos;ll email you a sign-in link.</p>
          </form>
        )}
      </div>
    </main>
  );
}

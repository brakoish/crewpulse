"use client";
import { useSession } from "next-auth/react";
import { useEffect, useState, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const SCORE_EMOJI: Record<number, string> = { 1: "😫", 2: "😕", 3: "😐", 4: "🙂", 5: "🤩" };

export default function TeamDetail() {
  const { status } = useSession();
  const router = useRouter();
  const params = useParams();
  const teamId = params.teamId as string;
  const [data, setData] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  const fetchResults = useCallback(async () => {
    const res = await fetch(`/api/pulse/results?teamId=${teamId}`);
    if (res.ok) setData(await res.json());
  }, [teamId]);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    if (status === "authenticated") fetchResults();
  }, [status, router, fetchResults]);

  const copyLink = () => {
    if (typeof window === 'undefined') return;
    const url = `${window.location.origin}/p/${data?.team?.slug}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const upgradeToPro = async () => {
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ teamId }),
    });
    if (res.ok) {
      const { url } = await res.json();
      window.location.href = url;
    }
  };

  if (!data) return <div className="min-h-screen flex items-center justify-center text-zinc-500">Loading...</div>;

  const chartData = data.results.map((r: any) => ({
    week: new Date(r.startDate).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    score: r.averageScore,
    responses: r.responseCount,
  }));

  const currentPulse = data.results[data.results.length - 1];
  const scoreEmoji = currentPulse?.averageScore ? SCORE_EMOJI[Math.round(currentPulse.averageScore)] : "—";

  return (
    <main className="min-h-screen px-6 py-8 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/dashboard" className="text-zinc-500 hover:text-white transition">← Back</Link>
        <h1 className="text-2xl font-bold">{data.team.name}</h1>
        <span className={`text-xs px-2 py-1 rounded-full ${data.team.plan === "pro" ? "bg-violet-600/20 text-violet-400" : "bg-zinc-800 text-zinc-400"}`}>
          {data.team.plan}
        </span>
      </div>

      {/* Pulse Link */}
      <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm text-zinc-500">Share this with your team:</p>
          <p className="text-violet-400 font-mono">{typeof window !== 'undefined' ? window.location.origin : ''}/p/{data.team.slug}</p>
        </div>
        <button onClick={copyLink} className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm transition">
          {copied ? "Copied! ✓" : "Copy Link"}
        </button>
      </div>

      {/* Current Week Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] text-center">
          <div className="text-4xl mb-2">{scoreEmoji}</div>
          <div className="text-2xl font-bold">{currentPulse?.averageScore || "—"}</div>
          <div className="text-sm text-zinc-500">Avg Score</div>
        </div>
        <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] text-center">
          <div className="text-4xl mb-2">✋</div>
          <div className="text-2xl font-bold">{currentPulse?.responseCount || 0}</div>
          <div className="text-sm text-zinc-500">Responses</div>
        </div>
        <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] text-center">
          <div className="text-4xl mb-2">📈</div>
          <div className="text-2xl font-bold">{data.results.length}</div>
          <div className="text-sm text-zinc-500">Weeks Tracked</div>
        </div>
      </div>

      {/* Trend Chart */}
      {chartData.length > 1 && (
        <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] mb-8">
          <h2 className="text-lg font-semibold mb-4">Vibe Trend</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="week" stroke="#71717a" fontSize={12} />
              <YAxis domain={[1, 5]} stroke="#71717a" fontSize={12} />
              <Tooltip
                contentStyle={{ background: "#13131a", border: "1px solid #27272a", borderRadius: "8px" }}
                labelStyle={{ color: "#a78bfa" }}
              />
              <Line type="monotone" dataKey="score" stroke="#7c3aed" strokeWidth={2} dot={{ fill: "#7c3aed" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Comments */}
      {currentPulse?.comments?.length > 0 && (
        <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] mb-8">
          <h2 className="text-lg font-semibold mb-4">Anonymous Comments</h2>
          <div className="space-y-3">
            {currentPulse.comments.map((c: any, i: number) => (
              <div key={i} className="p-3 rounded-lg bg-[var(--background)] text-sm text-zinc-300">
                &ldquo;{c.text}&rdquo;
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upgrade CTA */}
      {data.team.plan === "free" && (
        <div className="p-6 rounded-2xl bg-gradient-to-r from-violet-600/20 to-violet-800/10 border border-violet-500/30 text-center">
          <h3 className="text-lg font-semibold mb-2">Need more than 5 team members?</h3>
          <p className="text-zinc-400 text-sm mb-4">Upgrade to Pro for $9/mo flat — unlimited members, weekly digests, and more.</p>
          <button onClick={upgradeToPro} className="px-6 py-3 rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-semibold transition">
            Upgrade to Pro →
          </button>
        </div>
      )}
    </main>
  );
}

"use client";
import { useSession } from "next-auth/react";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [teams, setTeams] = useState<any[]>([]);
  const [newTeamName, setNewTeamName] = useState("");
  const [creating, setCreating] = useState(false);

  const fetchTeams = useCallback(async () => {
    const res = await fetch("/api/teams");
    if (res.ok) setTeams(await res.json());
  }, []);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    if (status === "authenticated") fetchTeams();
  }, [status, router, fetchTeams]);

  const createTeam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeamName.trim()) return;
    setCreating(true);
    const res = await fetch("/api/teams", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newTeamName }),
    });
    if (res.ok) {
      setNewTeamName("");
      fetchTeams();
    }
    setCreating(false);
  };

  if (status === "loading") return <div className="min-h-screen flex items-center justify-center text-zinc-500">Loading...</div>;

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || window.location.origin;

  return (
    <main className="min-h-screen px-6 py-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold"><span className="text-violet-400">Crew</span>Pulse</h1>
        <p className="text-sm text-zinc-500">{session?.user?.email}</p>
      </div>

      <form onSubmit={createTeam} className="flex gap-3 mb-8">
        <input
          value={newTeamName}
          onChange={(e) => setNewTeamName(e.target.value)}
          placeholder="New team name..."
          className="flex-1 px-4 py-3 rounded-lg bg-[var(--card)] border border-[var(--border)] text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
        <button
          type="submit"
          disabled={creating}
          className="px-6 py-3 rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-semibold transition disabled:opacity-50"
        >
          + Create Team
        </button>
      </form>

      {teams.length === 0 ? (
        <div className="text-center py-16 text-zinc-500">
          <div className="text-4xl mb-4">👋</div>
          <p>Create your first team to get started</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {teams.map((team: any) => (
            <Link
              key={team.id}
              href={`/dashboard/${team.id}`}
              className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] hover:border-violet-500/50 transition group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold group-hover:text-violet-400 transition">{team.name}</h3>
                  <p className="text-sm text-zinc-500 mt-1">
                    Pulse link: {appUrl}/p/{team.slug}
                  </p>
                </div>
                <div className="text-right">
                  <span className={`text-xs px-2 py-1 rounded-full ${team.plan === "pro" ? "bg-violet-600/20 text-violet-400" : "bg-zinc-800 text-zinc-400"}`}>
                    {team.plan}
                  </span>
                  {team.pulses?.[0] && (
                    <p className="text-sm text-zinc-500 mt-2">
                      {team.pulses[0]._count?.responses || 0} responses this week
                    </p>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}

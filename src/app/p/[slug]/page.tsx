"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

const EMOJIS = [
  { score: 1, emoji: "😫", label: "Rough" },
  { score: 2, emoji: "😕", label: "Meh" },
  { score: 3, emoji: "😐", label: "OK" },
  { score: 4, emoji: "🙂", label: "Good" },
  { score: 5, emoji: "🤩", label: "Great!" },
];

export default function PulsePage() {
  const params = useParams();
  const slug = params.slug as string;
  const [teamName, setTeamName] = useState("");
  const [pulseId, setPulseId] = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [noPulse, setNoPulse] = useState(false);

  useEffect(() => {
    fetch(`/api/pulse?slug=${slug}`)
      .then((r) => r.json())
      .then((data) => {
        setTeamName(data.teamName || "");
        if (data.pulse) {
          setPulseId(data.pulse.id);
        } else {
          setNoPulse(true);
        }
        setLoading(false);
      });
  }, [slug]);

  const submit = async () => {
    if (!selected) return;
    setError("");
    // Generate a simple fingerprint from browser info
    const fp = [navigator.userAgent, screen.width, screen.height, new Date().getTimezoneOffset()].join("|");
    const res = await fetch("/api/pulse", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pulseId, score: selected, comment, fingerprint: fp }),
    });
    if (res.ok) {
      setSubmitted(true);
    } else {
      const data = await res.json();
      setError(data.error || "Something went wrong");
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-zinc-500">Loading...</div>;

  if (noPulse) {
    return (
      <main className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <div className="text-5xl mb-4">😴</div>
          <h1 className="text-2xl font-bold mb-2">No active pulse</h1>
          <p className="text-zinc-400">There&apos;s no open pulse for {teamName || "this team"} right now. Check back later!</p>
        </div>
      </main>
    );
  }

  if (submitted) {
    return (
      <main className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-2xl font-bold mb-2">Thanks!</h1>
          <p className="text-zinc-400">Your anonymous response has been recorded. See you next week!</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold mb-1">{teamName}</h1>
          <p className="text-zinc-400">How was your week?</p>
        </div>

        <div className="flex justify-center gap-3 mb-8">
          {EMOJIS.map(({ score, emoji, label }) => (
            <button
              key={score}
              onClick={() => setSelected(score)}
              className={`flex flex-col items-center p-3 rounded-xl transition-all ${
                selected === score
                  ? "bg-violet-600/20 border-2 border-violet-500 scale-110"
                  : "bg-[var(--card)] border-2 border-transparent hover:border-[var(--border)]"
              }`}
            >
              <span className="text-3xl">{emoji}</span>
              <span className="text-xs text-zinc-400 mt-1">{label}</span>
            </button>
          ))}
        </div>

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Anything you want to share? (optional, anonymous)"
          rows={3}
          className="w-full px-4 py-3 rounded-lg bg-[var(--card)] border border-[var(--border)] text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none mb-4"
        />

        {error && <p className="text-red-400 text-sm mb-4 text-center">{error}</p>}

        <button
          onClick={submit}
          disabled={!selected}
          className="w-full py-3 rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-semibold transition disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Submit Anonymously 🔒
        </button>

        <p className="text-xs text-zinc-600 text-center mt-4">
          Powered by <span className="text-violet-400">CrewPulse</span> · Your response is completely anonymous
        </p>
      </div>
    </main>
  );
}

import Link from "next/link";

const EMOJIS = ["😫", "😕", "😐", "🙂", "🤩"];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <div className="text-xl font-bold">
          <span className="text-violet-400">Crew</span>Pulse
        </div>
        <Link
          href="/login"
          className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition"
        >
          Get Started
        </Link>
      </nav>

      {/* Hero */}
      <section className="text-center px-6 pt-20 pb-16 max-w-4xl mx-auto">
        <div className="text-5xl mb-6 space-x-2">
          {EMOJIS.map((e, i) => (
            <span key={i} className="inline-block animate-bounce" style={{ animationDelay: `${i * 0.1}s` }}>
              {e}
            </span>
          ))}
        </div>
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          How&apos;s your team <span className="text-violet-400">really</span> doing?
        </h1>
        <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto">
          A 10-second anonymous weekly check-in. No accounts for your team, no HR jargon, no per-seat pricing.
          Just share a link and find out.
        </p>
        <Link
          href="/login"
          className="inline-block px-8 py-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-lg font-semibold transition shadow-lg shadow-violet-600/25"
        >
          Start for Free →
        </Link>
        <p className="text-sm text-zinc-500 mt-4">Free for teams up to 5. No credit card required.</p>
      </section>

      {/* How it works */}
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">How it works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { emoji: "🔗", title: "Share a link", desc: "Create your team and get a unique pulse link. Share it in Slack, email, wherever." },
            { emoji: "✋", title: "Team votes", desc: "Each week, your crew rates how they're doing 1-5. Anonymous. Takes 10 seconds." },
            { emoji: "📊", title: "See the vibe", desc: "Track trends over time. Spot issues before they become problems." },
          ].map((step, i) => (
            <div key={i} className="text-center p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
              <div className="text-4xl mb-4">{step.emoji}</div>
              <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
              <p className="text-zinc-400 text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="px-6 py-16 max-w-5xl mx-auto" id="pricing">
        <h2 className="text-3xl font-bold text-center mb-4">Simple pricing</h2>
        <p className="text-zinc-400 text-center mb-12">No per-seat nonsense. One price, unlimited people.</p>
        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          <div className="p-8 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
            <h3 className="text-xl font-bold mb-2">Free</h3>
            <div className="text-4xl font-bold mb-1">$0</div>
            <p className="text-zinc-500 text-sm mb-6">forever</p>
            <ul className="space-y-3 text-sm text-zinc-300">
              <li>✅ Up to 5 team members</li>
              <li>✅ Unlimited pulse checks</li>
              <li>✅ Anonymous responses</li>
              <li>✅ Trend dashboard</li>
            </ul>
          </div>
          <div className="p-8 rounded-2xl bg-gradient-to-br from-violet-600/20 to-violet-800/10 border border-violet-500/30">
            <h3 className="text-xl font-bold mb-2">Pro</h3>
            <div className="text-4xl font-bold mb-1">$9<span className="text-lg font-normal text-zinc-400">/mo</span></div>
            <p className="text-zinc-500 text-sm mb-6">flat — not per user</p>
            <ul className="space-y-3 text-sm text-zinc-300">
              <li>✅ <strong>Unlimited</strong> team members</li>
              <li>✅ Everything in Free</li>
              <li>✅ Weekly email digests</li>
              <li>✅ Export data (CSV)</li>
              <li>✅ Priority support</li>
            </ul>
          </div>
        </div>
        <p className="text-center text-sm text-zinc-500 mt-8">
          Compare: TINYpulse charges $5/user/mo. For a 10-person team, that&apos;s $50/mo vs our $9. 🤷
        </p>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 text-center text-zinc-500 text-sm border-t border-[var(--border)]">
        <p>© {new Date().getFullYear()} CrewPulse. Built for small teams who give a damn.</p>
      </footer>
    </main>
  );
}

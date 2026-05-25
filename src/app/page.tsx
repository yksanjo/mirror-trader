import { readLeaderboard } from "@/lib/leaderboard";
import type { KolRow } from "@/lib/types";

export const dynamic = "force-dynamic";

async function safeLoad(): Promise<KolRow[]> {
  try {
    return await readLeaderboard("monthly");
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const rows = await safeLoad();
  const top = rows.slice(0, 25);

  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <header className="mb-10">
        <p className="text-xs uppercase tracking-widest text-[var(--muted)] mb-2">
          mirror family · #2
        </p>
        <h1 className="text-3xl font-semibold">Mirror Trader</h1>
        <p className="text-[var(--muted)] mt-2 max-w-2xl">
          Public on-chain track record for every pump.fun trader, refreshed
          daily from Kolscan. Top 50 by 30-day SOL PnL. Thesis-vs-track-record
          marketplace coming on top of this dataset — sequence after{" "}
          <a
            href="https://mirror-deployer.musicailab.com"
            className="text-[var(--accent)] hover:underline"
          >
            mirror-deployer
          </a>
          .
        </p>
      </header>

      {top.length === 0 ? (
        <div className="card p-8 text-[var(--muted)]">
          Leaderboard snapshot missing. Run{" "}
          <code className="text-[var(--accent)]">node ~/kol-tracker/index.js</code>{" "}
          to refresh, or set <code>KOL_TRACKER_DIR</code>.
        </div>
      ) : (
        <section className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#0a0c10] text-[var(--muted)]">
              <tr>
                <th className="text-left px-4 py-3 w-12">#</th>
                <th className="text-left px-4 py-3">Trader</th>
                <th className="text-right px-4 py-3">PnL (SOL)</th>
                <th className="text-right px-4 py-3">Win rate</th>
                <th className="text-right px-4 py-3">Trades</th>
              </tr>
            </thead>
            <tbody>
              {top.map((r) => (
                <tr key={r.wallet} className="border-t border-[var(--border)]">
                  <td className="px-4 py-3 text-[var(--muted)]">{r.rank}</td>
                  <td className="px-4 py-3">
                    {r.twitter ? (
                      <a
                        href={
                          r.twitter.startsWith("http")
                            ? r.twitter
                            : `https://x.com/${r.twitter}`
                        }
                        className="hover:text-[var(--accent)]"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {r.name || `@${r.twitter.split("/").pop()}`}
                      </a>
                    ) : (
                      <span className="text-[var(--muted)]">
                        {r.name || `${r.wallet.slice(0, 6)}…`}
                      </span>
                    )}
                  </td>
                  <td
                    className={`px-4 py-3 text-right tabular-nums ${
                      r.profit_sol >= 0
                        ? "text-[var(--accent)]"
                        : "text-[var(--danger)]"
                    }`}
                  >
                    {r.profit_sol >= 0 ? "+" : ""}
                    {r.profit_sol.toFixed(1)}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">
                    {(r.win_rate * 100).toFixed(0)}%
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-[var(--muted)]">
                    {r.total_trades}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <footer className="mt-10 text-xs text-[var(--muted)]">
        Data: Kolscan monthly top-50, refreshed by{" "}
        <a
          href="https://github.com/yksanjo"
          className="hover:text-[var(--accent)]"
        >
          @yksanjo
        </a>
        . MIT.
      </footer>
    </main>
  );
}

import { promises as fs } from "node:fs";
import path from "node:path";
import type { KolRow, Timeframe } from "./types";

// kol-tracker writes its outputs to ~/kol-tracker/out/. In production this
// path is overridden by KOL_TRACKER_DIR so the Pi deployment can point at a
// cron-refreshed snapshot mounted into /var/lib/mirror-trader/.
function dataDir(): string {
  return (
    process.env.KOL_TRACKER_DIR ??
    path.join(process.env.HOME ?? "/home/yojinbot", "kol-tracker", "out")
  );
}

function fileFor(tf: Timeframe): string {
  return path.join(dataDir(), `kols_${tf}.json`);
}

export async function readLeaderboard(tf: Timeframe): Promise<KolRow[]> {
  const file = fileFor(tf);
  const raw = await fs.readFile(file, "utf8");
  const rows = JSON.parse(raw) as KolRow[];
  return rows;
}

export async function readTrader(
  wallet: string,
  tf: Timeframe,
): Promise<KolRow | null> {
  const rows = await readLeaderboard(tf);
  return rows.find((r) => r.wallet === wallet) ?? null;
}

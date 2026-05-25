import { NextResponse } from "next/server";
import { readLeaderboard } from "@/lib/leaderboard";
import type { Timeframe } from "@/lib/types";

export const dynamic = "force-dynamic";

const VALID: ReadonlySet<Timeframe> = new Set(["daily", "weekly", "monthly"]);

export async function GET(req: Request): Promise<NextResponse> {
  const url = new URL(req.url);
  const raw = (url.searchParams.get("tf") ?? "monthly").toLowerCase();
  const tf = (VALID.has(raw as Timeframe) ? raw : "monthly") as Timeframe;
  const limit = Math.min(
    Math.max(1, Number(url.searchParams.get("limit") ?? "50")),
    100,
  );

  try {
    const rows = await readLeaderboard(tf);
    return NextResponse.json({ tf, rows: rows.slice(0, limit) });
  } catch (e) {
    return NextResponse.json(
      { error: `failed to load ${tf} leaderboard: ${(e as Error).message}` },
      { status: 500 },
    );
  }
}

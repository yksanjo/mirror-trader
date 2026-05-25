import { NextResponse } from "next/server";
import { readTrader } from "@/lib/leaderboard";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  { params }: { params: { wallet: string } },
): Promise<NextResponse> {
  const { wallet } = params;
  if (!wallet || wallet.length < 32 || wallet.length > 44) {
    return NextResponse.json({ error: "invalid wallet" }, { status: 400 });
  }

  const [daily, weekly, monthly] = await Promise.all([
    readTrader(wallet, "daily").catch(() => null),
    readTrader(wallet, "weekly").catch(() => null),
    readTrader(wallet, "monthly").catch(() => null),
  ]);

  if (!daily && !weekly && !monthly) {
    return NextResponse.json({ error: "trader not found in any timeframe" }, { status: 404 });
  }

  return NextResponse.json({ wallet, daily, weekly, monthly });
}

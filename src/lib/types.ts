// Shape returned by the Kolscan monthly leaderboard scraper at ~/kol-tracker.
// The dataset is reused as-is — mirror-trader does not re-scrape Kolscan.
export interface KolRow {
  rank: number;
  wallet: string;
  name: string;
  twitter: string | null;
  telegram: string | null;
  profit_sol: number;
  wins: number;
  losses: number;
  has_twitter: boolean;
  has_telegram: boolean;
  total_trades: number;
  win_rate: number;
}

export type Timeframe = "daily" | "weekly" | "monthly";

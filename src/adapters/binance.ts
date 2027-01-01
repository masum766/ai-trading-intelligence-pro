
import type { SupabaseClient } from "@supabase/supabase-js";

export interface MarketData {
  symbol: string;
  price: number;
  timestamp: string;
  provider: string;
  dataStatus: string;
  lastUpdated: string;
  dataQuality: string;
}

export async function getBinancePrice(
  supabase: SupabaseClient,
  symbol: string
): Promise<MarketData> {
  const { data, error } = await supabase.functions.invoke(
    "market-data",
    {
      body: {
        provider: "binance",
        symbol,
      },
    }
  );

  if (error) {
    throw new Error(error.message);
  }

  if (!data?.success || !data?.data) {
    throw new Error(data?.error || "Market data unavailable");
  }

  return data.data as MarketData;
}

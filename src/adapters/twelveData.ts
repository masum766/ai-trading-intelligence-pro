
import type { SupabaseClient } from "@supabase/supabase-js";
import type { MarketData } from "./binance";

export async function getTwelveDataPrice(
  supabase: SupabaseClient,
  symbol: string
): Promise<MarketData> {
  const { data, error } = await supabase.functions.invoke(
    "market-data",
    {
      body: {
        provider: "twelveData",
        symbol,
      },
    }
  );

  if (error) {
    throw new Error(error.message);
  }

  if (!data?.success || !data?.data) {
    throw new Error(data?.error || "Forex price unavailable");
  }

  return data.data as MarketData;
}

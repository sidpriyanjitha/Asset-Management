import { assets } from "../data/mockData";
import { isSupabaseConfigured, supabase } from "../lib/supabase";
import type { Asset } from "../types";

export async function fetchAssets(): Promise<Asset[]> {
  if (!isSupabaseConfigured || !supabase) return assets;
  const { data, error } = await supabase.from("assets").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data as unknown as Asset[];
}

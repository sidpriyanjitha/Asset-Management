import { useQuery } from "@tanstack/react-query";
import { fetchAssets } from "../services/assets";

export function useAssets() {
  return useQuery({ queryKey: ["assets"], queryFn: fetchAssets });
}

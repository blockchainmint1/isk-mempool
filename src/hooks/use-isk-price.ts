import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getIskPrice, type IskPrice } from "@/lib/isk/price.functions";

/** Shared ISK price query — single in-flight request across the app. */
export function useIskPrice() {
  const fn = useServerFn(getIskPrice);
  return useQuery<IskPrice | null>({
    queryKey: ["isk-price"],
    queryFn: () => fn(),
    refetchInterval: 60_000,
    staleTime: 60_000,
  });
}

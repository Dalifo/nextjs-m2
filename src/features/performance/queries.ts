import { unstable_cache } from "next/cache";
import { computePrimes } from "./computePrimes";

export async function measurePrimesWithoutCache(limit: number) {
  const start = performance.now();
  const result = computePrimes(limit);

  return {
    ...result,
    durationMs: performance.now() - start,
  };
}

const getCachedPrimeComputation = unstable_cache(
  async (limit: number) => computePrimes(limit),
  ["summit-supply-primes"],
  { revalidate: 3600 },
);

export async function measurePrimesWithCache(limit: number) {
  const start = performance.now();
  const result = await getCachedPrimeComputation(limit);

  return {
    ...result,
    durationMs: performance.now() - start,
  };
}

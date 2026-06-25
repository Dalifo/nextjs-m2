export type PrimeComputation = {
  limit: number;
  count: number;
  sum: number;
};

export function computePrimes(limit: number): PrimeComputation {
  const sieve = new Uint8Array(limit + 1);
  let count = 0;
  let sum = 0;

  for (let number = 2; number <= limit; number += 1) {
    if (sieve[number] === 1) {
      continue;
    }

    count += 1;
    sum += number;

    if (number * number <= limit) {
      for (let multiple = number * number; multiple <= limit; multiple += number) {
        sieve[multiple] = 1;
      }
    }
  }

  return { limit, count, sum };
}

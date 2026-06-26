import { NextResponse, type NextRequest } from "next/server";
import { getProductList } from "@/features/catalog/queries";

const CACHE_CONTROL = "public, max-age=60, stale-while-revalidate=300";
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 60;

export const runtime = "nodejs";

type RateLimitBucket = {
  count: number;
  resetAt: number;
};

// Protection pédagogique légère, locale à l'instance, pas une solution distribuée de production.
const rateLimitBuckets = new Map<string, RateLimitBucket>();

function getClientIp(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const firstForwardedIp = forwardedFor?.split(",")[0]?.trim();

  return firstForwardedIp || "local";
}

function checkRateLimit(ip: string) {
  const now = Date.now();

  for (const [bucketIp, bucket] of rateLimitBuckets) {
    if (bucket.resetAt <= now) {
      rateLimitBuckets.delete(bucketIp);
    }
  }

  const bucket = rateLimitBuckets.get(ip);

  if (!bucket) {
    rateLimitBuckets.set(ip, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });

    return { limited: false, retryAfter: 0 };
  }

  if (bucket.count >= RATE_LIMIT_MAX_REQUESTS) {
    return {
      limited: true,
      retryAfter: Math.ceil((bucket.resetAt - now) / 1000),
    };
  }

  bucket.count += 1;

  return { limited: false, retryAfter: 0 };
}

export async function GET(request: NextRequest) {
  const rateLimit = checkRateLimit(getClientIp(request));

  if (rateLimit.limited) {
    return NextResponse.json(
      { error: "Too many requests" },
      {
        status: 429,
        headers: {
          "Cache-Control": "no-store",
          "Retry-After": String(rateLimit.retryAfter),
        },
      },
    );
  }

  try {
    const products = await getProductList();

    return NextResponse.json(
      { products },
      {
        headers: {
          "Cache-Control": CACHE_CONTROL,
        },
      },
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to load products" },
      { status: 500 },
    );
  }
}

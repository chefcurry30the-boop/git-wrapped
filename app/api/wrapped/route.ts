import { auth } from "@/auth";
import { fetchGitHubStats } from "@/lib/github";
import { aggregateStats } from "@/lib/stats";
import { Redis } from "@upstash/redis";

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

function getErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  return String(err);
}

export async function GET() {
  const session = await auth();
  if (!session?.user?.login || !session?.accessToken) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const login = session.user.login;
  const cacheKey = `wrapped:${login}:${new Date().getFullYear()}`;

  const cached = await redis.get(cacheKey);
  if (cached) {
    return Response.json(cached);
  }

  try {
    const userData = await fetchGitHubStats(session.accessToken, login);
    const stats = aggregateStats(userData);
    await redis.setex(cacheKey, 3600, stats);
    return Response.json(stats);
  } catch (err: unknown) {
    return Response.json({ error: getErrorMessage(err) }, { status: 500 });
  }
}

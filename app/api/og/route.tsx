import { ImageResponse } from "next/og";
import { Redis } from "@upstash/redis";
import { WrappedStats } from "@/lib/stats";

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const user = searchParams.get("user");

  if (!user) {
    return new Response("Missing user parameter", { status: 400 });
  }

  const cacheKey = `wrapped:${user}:${new Date().getFullYear()}`;
  const stats = await redis.get<WrappedStats>(cacheKey);

  if (!stats) {
    return new Response("Stats not found", { status: 404 });
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
          color: "white",
          fontFamily: "sans-serif",
          padding: "60px",
        }}
      >
        <div style={{ fontSize: "48px", fontWeight: "bold", marginBottom: "20px" }}>
          Git Wrapped {new Date().getFullYear()}
        </div>
        <div style={{ fontSize: "80px", marginBottom: "20px" }}>
          {stats.personalityEmoji}
        </div>
        <div style={{ fontSize: "40px", fontWeight: "bold", marginBottom: "10px" }}>
          {stats.personality}
        </div>
        <div style={{ fontSize: "28px", opacity: 0.9, marginBottom: "30px" }}>
          @{user}
        </div>
        <div
          style={{
            display: "flex",
            gap: "40px",
            fontSize: "24px",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div style={{ fontWeight: "bold", fontSize: "32px" }}>{stats.totalCommits}</div>
            <div style={{ opacity: 0.7 }}>Commits</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontWeight: "bold", fontSize: "32px" }}>{stats.totalPRs}</div>
            <div style={{ opacity: 0.7 }}>PRs</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontWeight: "bold", fontSize: "32px" }}>{stats.longestStreak}</div>
            <div style={{ opacity: 0.7 }}>Day Streak</div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}

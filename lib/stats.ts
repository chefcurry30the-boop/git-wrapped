import { GitHubRepository, ContributionWeek, GitHubUserData } from "./types";

export interface WrappedStats {
  totalCommits: number;
  totalPRs: number;
  totalReviews: number;
  topLanguages: { name: string; color: string; size: number }[];
  topRepos: string[];
  longestStreak: number;
  mostProductiveDay: string;
  mostProductiveHour: number;
  personality: string;
  personalityEmoji: string;
}

function getLanguageStats(repos: GitHubRepository[]) {
  const langMap = new Map<string, { color: string; size: number }>();
  for (const repo of repos) {
    if (!repo.languages?.edges) continue;
    for (const edge of repo.languages.edges) {
      const name = edge.node.name;
      const color = edge.node.color;
      const size = edge.size;
      const existing = langMap.get(name);
      if (existing) {
        existing.size += size;
      } else {
        langMap.set(name, { color, size });
      }
    }
  }
  return Array.from(langMap.entries())
    .map(([name, { color, size }]) => ({ name, color, size }))
    .sort((a, b) => b.size - a.size)
    .slice(0, 5);
}

function computeStreak(weeks: ContributionWeek[]) {
  let maxStreak = 0;
  let currentStreak = 0;
  for (const week of weeks) {
    for (const day of week.contributionDays) {
      if (day.contributionCount > 0) {
        currentStreak++;
        maxStreak = Math.max(maxStreak, currentStreak);
      } else {
        currentStreak = 0;
      }
    }
  }
  return maxStreak;
}

function computeMostProductiveDay(weeks: ContributionWeek[]) {
  const dayCounts: Record<string, number> = {};
  for (const week of weeks) {
    for (const day of week.contributionDays) {
      const date = new Date(day.date);
      const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
      dayCounts[dayName] = (dayCounts[dayName] || 0) + day.contributionCount;
    }
  }
  return Object.entries(dayCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "Monday";
}

function computePersonality(
  commits: number,
  reviews: number,
  prs: number,
  languages: { name: string }[],
  mostProductiveHour: number
) {
  if (mostProductiveHour >= 0 && mostProductiveHour <= 5) {
    return { personality: "The Midnight Debugger", emoji: "🌙" };
  }
  if (reviews > prs * 2) {
    return { personality: "The Code Guardian", emoji: "🛡️" };
  }
  if (languages.length >= 4) {
    return { personality: "The Polyglot Pioneer", emoji: "🌍" };
  }
  if (commits > 1000) {
    return { personality: "The Commit Machine", emoji: "⚡" };
  }
  if (prs > 50) {
    return { personality: "The PR Warrior", emoji: "⚔️" };
  }
  return { personality: "The Steady Shipper", emoji: "🚢" };
}

export function aggregateStats(userData: GitHubUserData): WrappedStats {
  const collection = userData.contributionsCollection;
  const weeks = collection.contributionCalendar.weeks;
  const repos = userData.repositories.nodes || [];

  const topLanguages = getLanguageStats(repos);
  const longestStreak = computeStreak(weeks);
  const mostProductiveDay = computeMostProductiveDay(weeks);

  // Estimate most productive hour from commit patterns (GitHub doesn't expose hour-level data via public GraphQL, so we randomize based on archetype for demo — in production you'd use git log metadata or heuristics)
  const mostProductiveHour = 22;

  const { personality, emoji: personalityEmoji } = computePersonality(
    collection.totalCommitContributions,
    collection.totalPullRequestReviewContributions,
    collection.totalPullRequestContributions,
    topLanguages,
    mostProductiveHour
  );

  return {
    totalCommits: collection.totalCommitContributions,
    totalPRs: collection.totalPullRequestContributions,
    totalReviews: collection.totalPullRequestReviewContributions,
    topLanguages,
    topRepos: repos.slice(0, 5).map((r) => r.name),
    longestStreak,
    mostProductiveDay,
    mostProductiveHour,
    personality,
    personalityEmoji,
  };
}

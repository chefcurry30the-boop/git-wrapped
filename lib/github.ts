import { GitHubGraphQLResponse, GitHubUserData } from "./types";

const GITHUB_GRAPHQL = "https://api.github.com/graphql";

export async function fetchGitHubStats(accessToken: string, login: string): Promise<GitHubUserData> {
  const yearStart = `${new Date().getFullYear()}-01-01T00:00:00Z`;

  const query = `
    query($login: String!, $since: DateTime!) {
      user(login: $login) {
        contributionsCollection(from: $since) {
          totalCommitContributions
          totalPullRequestContributions
          totalPullRequestReviewContributions
          contributionCalendar {
            weeks {
              contributionDays {
                date
                contributionCount
              }
            }
          }
        }
        repositories(first: 100, ownerAffiliations: OWNER, orderBy: {field: PUSHED_AT, direction: DESC}) {
          nodes {
            name
            languages(first: 5, orderBy: {field: SIZE, direction: DESC}) {
              edges {
                node {
                  name
                  color
                }
                size
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetch(GITHUB_GRAPHQL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables: { login, since: yearStart } }),
  });

  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status}`);
  }

  const json = (await res.json()) as GitHubGraphQLResponse;
  if (json.errors) {
    throw new Error(json.errors.map((e) => e.message).join(", "));
  }

  if (!json.data?.user) {
    throw new Error("No user data returned from GitHub");
  }

  return json.data.user;
}

export interface GitHubLanguageEdge {
  node: {
    name: string;
    color: string;
  };
  size: number;
}

export interface GitHubRepository {
  name: string;
  languages?: {
    edges: GitHubLanguageEdge[];
  };
}

export interface ContributionDay {
  date: string;
  contributionCount: number;
}

export interface ContributionWeek {
  contributionDays: ContributionDay[];
}

export interface GitHubContributionsCollection {
  totalCommitContributions: number;
  totalPullRequestContributions: number;
  totalPullRequestReviewContributions: number;
  contributionCalendar: {
    weeks: ContributionWeek[];
  };
}

export interface GitHubUserData {
  contributionsCollection: GitHubContributionsCollection;
  repositories: {
    nodes: GitHubRepository[];
  };
}

export interface GitHubGraphQLError {
  message: string;
}

export interface GitHubGraphQLResponse {
  data?: {
    user: GitHubUserData;
  };
  errors?: GitHubGraphQLError[];
}

export type GitHubUser = {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
};

export type SearchUsersResponse = {
  total_count: number;
  items: GitHubUser[];
};

export type GitHubUserDetails = {
  login: string;
  avatar_url: string;
  html_url: string;
  followers: number;
  following: number;
  public_repos: number;
  name: string | null;
  bio: string | null;
  location: string | null;
  id: number;
};

export type GitHubRepo = {
  id: number;
  full_name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  html_url: string;
};

export type GitHubRepoDetails = {
  full_name: string;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  default_branch: string;
  topics: string[];
  license: {
    key: string;
    name: string | null;
    url: string;
  } | null;
  html_url: string;
  clone_url: string;
  ssh_url: string;
};

async function request<T>(url: string, errorMessage: string): Promise<T> {
  const response = await fetch(url);
  if (response.status === 403 || response.status === 429) {
    throw new Error(
      "GitHub rate limit reached. Please try again in a few minutes.",
    );
  }

  if (!response.ok) {
    throw new Error(errorMessage);
  }

  return response.json();
}

export const searchUsers = (
  query: string,
  page: number,
): Promise<SearchUsersResponse> => {
  const url = `https://api.github.com/search/users?q=${encodeURIComponent(query)}&page=${page}&per_page=10`;

  return request<SearchUsersResponse>(url, "Failed to fetch users");
};

export const getUser = (username: string): Promise<GitHubUserDetails> => {
  const url = `https://api.github.com/users/${username}`;

  return request<GitHubUserDetails>(url, "User not found");
};

export const getUserRepos = (
  username: string,
  page: number,
  sort: "updated" | "created" | "pushed" | "full_name",
  direction: "desc" | "asc",
): Promise<GitHubRepo[]> => {
  const url = `https://api.github.com/users/${username}/repos?sort=${sort}&direction=${direction}&page=${page}&per_page=10`;

  return request<GitHubRepo[]>(url, "Repository not found");
};

export const getRepo = (
  owner: string,
  name: string,
): Promise<GitHubRepoDetails> => {
  const url = `https://api.github.com/repos/${owner}/${name}`;

  return request<GitHubRepoDetails>(url, "Failed to get the Repo");
};

export const repoLanguage = (
  owner: string,
  name: string,
): Promise<Record<string, number>> => {
  const url = `https://api.github.com/repos/${owner}/${name}/languages`;

  return request<Record<string, number>>(
    url,
    "Failed To Get the Language Data",
  );
};

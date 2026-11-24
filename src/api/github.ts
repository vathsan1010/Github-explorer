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

export const searchUsers = async (
  query: string,
): Promise<SearchUsersResponse> => {
  const response = await fetch(
    // `https://api.github.com/search/users?q=${encodeURIComponent(query)}&per_page=10`,
    `https://api.github.com/search/users?q=${query}&per_page=10`,
  );
  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }
  return response.json();
};

export const getUser = async (username: string): Promise<GitHubUserDetails> => {
  const response = await fetch(`https://api.github.com/users/${username}`);
  if (!response.ok) {
    throw new Error("User not found");
  }

  return response.json();
};

export const getUserRepos = async(username: string): Promise<GitHubRepo[]> =>{
    const response =  await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`)
    if(!response.ok){
        throw new Error("Repository not found")
    }

    return response.json()
}

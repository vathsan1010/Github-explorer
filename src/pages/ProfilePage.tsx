import { useParams,useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getUser, getUserRepos } from "../api/github";

function ProfilePage() {
  const { username } = useParams();
  const navigate =  useNavigate()

  const { data, isLoading, error } = useQuery({
    queryKey: ["user", username],
    queryFn: () => getUser(username!),
    enabled: !!username,
    staleTime: 5 * 60 * 1000,
  });

  const {
    data: repoData,
    isLoading: repoLoading,
    error: repoError,
  } = useQuery({
    queryKey: ["repos", username],
    queryFn: () => getUserRepos(username!),
    enabled: !!username,
    staleTime: 5 * 60 * 1000,
  });

  return (
    <div>
      <button onClick={() => navigate(-1)}>Back to search</button>

      {isLoading && <p>Loading...</p>}
      {error && <p>{error.message}</p>}

      {data && (
        <div>
          <img src={data.avatar_url} alt={data.login} width={100} />
          <h1>{data.name ?? data.login}</h1>
          <p>@{data.login}</p>
          {data.bio && <p>{data.bio}</p>}
          {data.location && <p>{data.location}</p>}
          <p>Followers: {data.followers}</p>
          <p>Following: {data.following}</p>
          <p>Public repos: {data.public_repos}</p>

          <a href={data.html_url}>View on GitHub</a>
        </div>
      )}

      <div>
        {repoLoading && <p>Repo Loading...</p>}
        {repoError && <p>{repoError.message}</p>}
        {!repoLoading && !repoError && repoData?.length === 0 && (
          <p>No public repositories.</p>
        )}

        {repoData?.map((repo) => {
          return (
            <div key={repo.id}>
              <h3>{repo.full_name}</h3>

              {repo.description && <p>{repo.description}</p>}

              {repo.language && <p>Language: {repo.language}</p>}

              <p>Stars: {repo.stargazers_count}</p>

              <p>Forks: {repo.forks_count}</p>

              <a href={repo.html_url} target="_blank" rel="noreferrer">
                View Repository
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export default ProfilePage;

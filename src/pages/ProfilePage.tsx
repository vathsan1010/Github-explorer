import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getUser, getUserRepos } from "../api/github";

function ProfilePage() {
  const { username } = useParams();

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
    queryKey: ["repo", username],
    queryFn: () => getUserRepos(username!),
    enabled: !!username,
    staleTime: 5 * 60 * 1000,
  });

  console.log("repo", repoData);

  return (
    <div>
      <Link to="/">Back to search</Link>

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

        {repoData?.map((repo) => {
          return (
            <div key={repo.id}>
              <h3>{repo.name}</h3>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export default ProfilePage;

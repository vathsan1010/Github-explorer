import {
  useParams,
  useNavigate,
  Link,
  useSearchParams,
} from "react-router-dom";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getUser, getUserRepos } from "../api/github";
import { useBookmarkStore } from "../store/bookmarkStore";
import Pagination from "../component/Pagination";
import RepoCardSkeleton from "../component/RepoCardSkeleton";

const SORT_VALUES = ["created", "updated", "pushed", "full_name"] as const;
const DIRECTION_VALUES = ["asc", "desc"] as const;

function ProfilePage() {
  const { username } = useParams();
  const [repoParams, setRepoParams] = useSearchParams();
  const navigate = useNavigate();
  const bookmarks = useBookmarkStore((state) => state.bookmarks);
  const addBookmark = useBookmarkStore((state) => state.addBookmark);
  const removeBookmark = useBookmarkStore((state) => state.removeBookmark);
  const page = Math.max(1, Number(repoParams.get("page")) || 1);

  const sort =
    SORT_VALUES.find((v) => v === repoParams.get("sort")) ?? "updated";

  const direction =
    DIRECTION_VALUES.find((v) => v === repoParams.get("direction")) ?? "desc";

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
    queryKey: ["repos", username, page, sort, direction],
    queryFn: () => getUserRepos(username!, page, sort, direction),
    enabled: !!username,
    staleTime: 5 * 60 * 1000,
    placeholderData: keepPreviousData,
  });
  const totalPages = Math.ceil((data?.public_repos ?? 0) / 10);

  const handleNext = () => {
    setRepoParams(
      {
        page: String(page + 1),
        sort,
        direction,
      },
      { replace: true },
    );
  };

  const handlePrevious = () => {
    setRepoParams(
      {
        page: String(page - 1),
        sort,
        direction,
      },
      { replace: true },
    );
  };

  const isBookmarked = data ? bookmarks.some((b) => b.id === data.id) : false;

  return (
    <div>
      <button className="back" onClick={() => navigate(-1)}>
        ← Back to search
      </button>

      {isLoading && <p>Loading...</p>}
      {error && <p>{error.message}</p>}

      {data && (
        <div className="profile">
          <img
            src={data.avatar_url}
            alt={data.login}
            className="avatar avatar-lg"
          />

          <div className="profile-info">
            <h1>{data.name ?? data.login}</h1>
            <p className="muted">@{data.login}</p>

            {data.bio && <p className="muted">{data.bio}</p>}
            {data.location && <p className="muted">{data.location}</p>}

            <div className="stats">
              <div className="stat">
                <strong>{data.followers}</strong>
                <span>Followers</span>
              </div>

              <div className="stat">
                <strong>{data.following}</strong>
                <span>Following</span>
              </div>

              <div className="stat">
                <strong>{data.public_repos}</strong>
                <span>Repositories</span>
              </div>
            </div>

            <div className="actions">
              <a
                className="button-link"
                href={data.html_url}
                target="_blank"
                rel="noreferrer"
              >
                View on GitHub
              </a>

              {isBookmarked ? (
                <button onClick={() => removeBookmark(data.id)}>
                  Remove bookmark
                </button>
              ) : (
                <button
                  className="primary"
                  onClick={() =>
                    addBookmark({
                      id: data.id,
                      login: data.login,
                      avatar_url: data.avatar_url,
                      html_url: data.html_url,
                    })
                  }
                >
                  Bookmark
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="controls">
        <label>
          Sort:{" "}
          <select
            value={sort}
            onChange={(e) =>
              setRepoParams(
                { page: "1", sort: e.target.value, direction },
                { replace: true },
              )
            }
          >
            <option value="created">Created</option>
            <option value="updated">Updated</option>
            <option value="pushed">Pushed</option>
            <option value="full_name">Name</option>
          </select>
        </label>

        <label>
          Direction:{" "}
          <select
            value={direction}
            onChange={(e) =>
              setRepoParams(
                { page: "1", sort, direction: e.target.value },
                { replace: true },
              )
            }
          >
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>
        </label>
      </div>

      <div className="repo-list">
        {repoLoading && (
          <div className="repo-list">
            {Array.from({ length: 3 }, (_, i) => (
              <RepoCardSkeleton key={i} />
            ))}
          </div>
        )}
        {repoError && <p>{repoError.message}</p>}

        {!repoLoading && !repoError && repoData?.length === 0 && (
          <p>No repositories found.</p>
        )}

        {repoData?.map((repo) => (
          <div className="repo-card" key={repo.id}>
            <Link className="repo-name" to={`/repo/${repo.full_name}`}>
              {repo.full_name}
            </Link>

            {repo.description && <p className="muted">{repo.description}</p>}

            <div className="repo-meta">
              {repo.language && <span>{repo.language}</span>}
              <span>★ {repo.stargazers_count}</span>
              <span>Forks {repo.forks_count}</span>
            </div>
          </div>
        ))}

        {totalPages > 1 && (
          <Pagination
            page={page}
            onNext={handleNext}
            onPrevious={handlePrevious}
            totalPages={totalPages}
          />
        )}
      </div>
    </div>
  );
}
export default ProfilePage;

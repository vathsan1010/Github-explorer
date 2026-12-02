import { getRepo, repoLanguage } from "../api/github";
import { useQuery } from "@tanstack/react-query";
import { useParams, useNavigate } from "react-router-dom";
import ProfileSkeleton from "../component/ProfileSkeleton";
import CloneBox from "../component/CloneBox";

function RepoPage() {
  const navigate = useNavigate();
  const { owner, name } = useParams();
  const { data, isLoading, error } = useQuery({
    queryKey: ["repo", owner, name],
    queryFn: () => getRepo(owner!, name!),
    enabled: !!owner && !!name,
    staleTime: 5 * 60 * 1000,
  });

  const {
    data: langData,
    isLoading: langLoading,
    error: langError,
  } = useQuery({
    queryKey: ["languages", owner, name],
    queryFn: () => repoLanguage(owner!, name!),
    enabled: !!owner && !!name,
    staleTime: 5 * 60 * 1000,
  });

  const languages = langData ?? {};

  const total = Object.values(languages).reduce((sum, count) => sum + count, 0);

  const languageStats = Object.entries(languages).map(([language, count]) => ({
    language,
    percentage: total > 0 ? ((count / total) * 100).toFixed(1) : "",
  }));

  return (
    <div>
      <button className="back" onClick={() => navigate(-1)}>
        ← Back
      </button>

      {isLoading && <ProfileSkeleton />}
      {error && <p>{error.message}</p>}

      {data && (
        <>
          <div className="repo-header">
            <CloneBox httpsUrl={data.clone_url} sshUrl={data.ssh_url} />
            <h1>{data.full_name}</h1>
            {data.description && <p className="muted">{data.description}</p>}

            <div className="stats">
              <div className="stat">
                <strong>{data.stargazers_count}</strong>
                <span>Stars</span>
              </div>
              <div className="stat">
                <strong>{data.forks_count}</strong>
                <span>Forks</span>
              </div>
              <div className="stat">
                <strong>{data.open_issues_count}</strong>
                <span>Open issues</span>
              </div>
              <div className="stat">
                <strong>{data.language ?? "None"}</strong>
                <span>Main language</span>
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
            </div>
            
          </div>

          <div className="section-card">
            <h3>Topics</h3>
            {data.topics.length > 0 ? (
              <div className="topics">
                {data.topics.map((topic) => (
                  <span className="topic" key={topic}>
                    {topic}
                  </span>
                ))}
              </div>
            ) : (
              <p className="muted">No topics available</p>
            )}
          </div>
        </>
      )}

      <div className="section-card">
        <h3>Languages</h3>
        {langLoading && <p>Loading languages...</p>}
        {langError && <p>{langError.message}</p>}

        {langData && Object.keys(langData).length === 0 && (
          <p className="muted">No languages found for this repository.</p>
        )}

        {languageStats.map((lang) => (
          <div className="lang-row" key={lang.language}>
            <div className="lang-label">
              <span>{lang.language}</span>
              <span className="muted">{lang.percentage}%</span>
            </div>
            <div className="lang-track">
              <div
                className="lang-fill"
                style={{ width: `${lang.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {data && (
        <div className="section-card">
          <h3>License</h3>
          {data.license ? (
            <p>
              {data.license.name ?? "Not specified"}
              {data.license.url && (
                <>
                  {" "}
                  ·{" "}
                  <a href={data.license.url} target="_blank" rel="noreferrer">
                    View license
                  </a>
                </>
              )}
            </p>
          ) : (
            <p className="muted">No license information available</p>
          )}
        </div>
      )}
    </div>
  );
}

export default RepoPage;

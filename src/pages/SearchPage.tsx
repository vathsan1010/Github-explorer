import { useCallback, useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { searchUsers } from "../api/github";
import { useSearchParams, useNavigate } from "react-router-dom";
import Pagination from "../component/Pagination";
import UserCard from "../component/UserCard";
import UserCardSkeleton from "../component/UserCardSkeleton";

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchTerm = searchParams.get("q") ?? "";
  const page = Number(searchParams.get("page") ?? 1);
  const [query, setQuery] = useState<string>(searchTerm);
  const navigate = useNavigate();

  const { data, isLoading, error } = useQuery({
    queryKey: ["users", searchTerm, page],
    queryFn: () => searchUsers(searchTerm, page),
    enabled: searchTerm !== "",
    staleTime: 5 * 60 * 1000,
    placeholderData: keepPreviousData,
  });

  const handleSearch = () => {
    if (query.trim() === "") return;
    setSearchParams({ q: query.trim() });
  };

  const totalPages = Math.min(Math.ceil((data?.total_count ?? 0) / 10), 100);

  const handleNext = useCallback(() => {
    setSearchParams(
      {
        q: searchTerm,
        page: String(page + 1),
      },
      { replace: true },
    );
  }, [page, searchTerm, setSearchParams]);

  const handlePrevious = useCallback(() => {
    setSearchParams(
      {
        q: searchTerm,
        page: String(page - 1),
      },
      { replace: true },
    );
  }, [page, setSearchParams, searchTerm]);

  return (
    <div>
      <h1>GITHUB USERS</h1>
      <div className="search-bar">
        <input
          placeholder="Enter the user name"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={handleSearch} className="primary">
          Search
        </button>
        <button onClick={() => navigate("/bookmarks")}>BookMark</button>
      </div>
      {isLoading && (
        <div className="user-list">
          {Array.from({ length: 5 }, (_, i) => (
            <UserCardSkeleton key={i} />
          ))}
        </div>
      )}
      {searchTerm && !isLoading && !error && data?.items.length === 0 && (
        <p>No users found</p>
      )}
      <div className="user-list">
        {data?.items.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
      {error && <p>{error.message}</p>}
      {totalPages > 1 && (
        <Pagination
          page={page}
          onNext={handleNext}
          onPrevious={handlePrevious}
          totalPages={totalPages}
        />
      )}
    </div>
  );
}

export default SearchPage;

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { searchUsers } from "../api/github";
import { Link,useSearchParams } from "react-router-dom";

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchTerm = searchParams.get("q") ?? "";
  const [query, setQuery] = useState<string>(searchTerm);

  const { data, isLoading, error } = useQuery({
    queryKey: ["users", searchTerm],
    queryFn: () => searchUsers(searchTerm),
    enabled: searchTerm !== "",
    staleTime: 5 * 60 * 1000,
  });

  const handleSearch = () => {
    if (query.trim() === "") return;
    setSearchParams({ q: query.trim() });
  };
  return (
    <div>
      <h1>GITHUB USERS</h1>
      <input
        placeholder="Enter the user name"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
      {isLoading && <p>Loading...</p>}

      {searchTerm && !isLoading && !error && data?.items.length === 0 && (
        <p>No users found</p>
      )}

      {data?.items.map((user) => (
        <div key={user.id}>
          <Link to={`/user/${user.login}`}>{user.login}</Link>
          <img src={user.avatar_url} alt={user.login} width={40} />
        </div>
      ))}
      {error && <p>{error.message}</p>}
    </div>
  );
}

export default SearchPage;

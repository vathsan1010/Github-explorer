import { memo } from "react";
import type { GitHubUser } from "../api/github";
import { Link } from "react-router-dom";

type UserCardProps = {
  user: GitHubUser;
};

function UserCard({ user }: UserCardProps) {
  return (
   
      <Link to={`/user/${user.login}`} className="user-card">
        <img src={user.avatar_url} alt={user.login}  className="avatar"/>
        <p>{user.login}</p>
      </Link>
    
  );
}
export default memo(UserCard);

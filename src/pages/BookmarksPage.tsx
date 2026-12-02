import { useBookmarkStore } from "../store/bookmarkStore";
import { useNavigate, Link } from "react-router-dom";

function BookmarksPage() {
  const navigate = useNavigate();
  const bookmarks = useBookmarkStore((state) => state.bookmarks);
  const removeBookmark = useBookmarkStore((state) => state.removeBookmark);

  return (
    <div>
      <button className="back" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <h1>Bookmarks</h1>

      {bookmarks.length === 0 ? (
        <p className="muted">
          No bookmarks yet. Open a profile and click Bookmark.
        </p>
      ) : (
        <div className="user-list">
          {bookmarks.map((user) => (
            <div className="bookmark-row" key={user.id}>
              <Link className="bookmark-link" to={`/user/${user.login}`}>
                <img
                  className="avatar"
                  src={user.avatar_url}
                  alt={user.login}
                />
                <p>{user.login}</p>
              </Link>
              <button
                className="danger"
                onClick={() => removeBookmark(user.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BookmarksPage;

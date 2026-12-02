import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import SearchPage from "./pages/SearchPage";

const ProfilePage = lazy(() => import("./pages/ProfilePage"));
const RepoPage = lazy(() => import("./pages/RepoPage"));
const BookmarksPage = lazy(() => import("./pages/BookmarksPage"));

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <main className="container">
      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/user/:username" element={<ProfilePage />} />
        <Route path="/repo/:owner/:name" element={<RepoPage />} />
        <Route path="/bookmarks" element={<BookmarksPage />} />
        <Route path="*" element={<p>Page not found</p>} />
      </Routes>
      </main>
    </Suspense>
  );
}
export default App;

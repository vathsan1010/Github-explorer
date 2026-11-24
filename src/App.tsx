import { Routes, Route } from "react-router-dom";
import SearchPage from "./pages/SearchPage";
import ProfilePage from "./pages/ProfilePage";


function App() {
  return (
    <Routes>
      <Route path="/" element={<SearchPage />} />
      <Route path="/user/:username" element={<ProfilePage/>} />
      <Route path="*" element={<p>Page not found</p>} />
    </Routes>
  );
}
export default App;
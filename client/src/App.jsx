import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import ExplorePage from "./pages/ExplorePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import MediaPage from "./pages/MediaPage.jsx";
import MyPostsPage from "./pages/MyPostsPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

function App() {
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<ExplorePage />} />
          <Route path="/media/:id" element={<MediaPage />} />
          <Route path="/my-posts" element={<MyPostsPage />} />
          {/* any other url */}
          <Route path="*" element={<NotFoundPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Routes>
      </div>
    </>
  );
}

export default App;

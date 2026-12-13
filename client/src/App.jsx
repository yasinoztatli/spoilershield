import { Routes, Route } from "react-router-dom";
import ExplorePage from "./pages/ExplorePage.jsx";

function App() {
  return (
    <div className="container">
      <Routes>
        <Route path="/" element={<ExplorePage />} />
      </Routes>
    </div>
  );
}

export default App;

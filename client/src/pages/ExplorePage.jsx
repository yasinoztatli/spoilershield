import { useEffect, useState } from "react";
import { apiRequest } from "../api.js";
import MediaCard from "../components/MediaCard.jsx";

function ExplorePage() {
  const [mediaList, setMediaList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");

  // load the titles once when the page opens
  useEffect(() => {
    apiRequest("/media")
      .then((data) => setMediaList(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // the list is small, so filtering is done here instead of on the server
  const filteredList = mediaList.filter((media) => {
    const matchesSearch = media.title.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === "All" || media.media_type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div>
      <h1>Explore</h1>
      <p className="subtitle">Pick a title and read theories without spoilers.</p>

      <div className="filters">
        <input
          type="text"
          placeholder="Search titles..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="All">All</option>
          <option value="Movie">Movies</option>
          <option value="TV Series">TV Series</option>
        </select>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && filteredList.length === 0 && <p>No titles found.</p>}

      <div className="media-grid">
        {filteredList.map((media) => (
          <MediaCard key={media.id} media={media} />
        ))}
      </div>
    </div>
  );
}

export default ExplorePage;

import { useEffect, useState } from "react";
import { apiRequest } from "../api.js";
import MediaCard from "../components/MediaCard.jsx";

function ExplorePage() {
  const [mediaList, setMediaList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // load the titles once when the page opens
  useEffect(() => {
    apiRequest("/media")
      .then((data) => setMediaList(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1>Explore</h1>
      <p className="subtitle">Pick a title and read theories without spoilers.</p>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      <div className="media-grid">
        {mediaList.map((media) => (
          <MediaCard key={media.id} media={media} />
        ))}
      </div>
    </div>
  );
}

export default ExplorePage;

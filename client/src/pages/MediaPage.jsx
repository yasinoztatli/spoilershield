import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiRequest } from "../api.js";
import TheoryPostCard from "../components/TheoryPostCard.jsx";

function MediaPage() {
  // the id comes from the url, e.g. /media/3
  const { id } = useParams();

  const [media, setMedia] = useState(null);
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest(`/media/${id}`)
      .then((data) => setMedia(data))
      .catch((err) => setError(err.message));

    apiRequest(`/posts?media_id=${id}`)
      .then((data) => setPosts(data))
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) {
    return <p className="error">{error}</p>;
  }
  if (!media) {
    return <p>Loading...</p>;
  }

  const unit = media.media_type === "Movie" ? "Minute" : "Episode";

  return (
    <div>
      <Link to="/">&larr; Back to explore</Link>

      <div className="media-header">
        <span className="media-type">{media.media_type}</span>
        <h1>{media.title}</h1>
        <p className="subtitle">
          {media.total_units} {unit.toLowerCase()}s &middot; {posts.length} theories
        </p>
      </div>

      <h2>Theories</h2>
      {posts.length === 0 && <p>No theories yet. Be the first one!</p>}

      {posts.map((post) => (
        <TheoryPostCard key={post.id} post={post} unit={unit} />
      ))}
    </div>
  );
}

export default MediaPage;

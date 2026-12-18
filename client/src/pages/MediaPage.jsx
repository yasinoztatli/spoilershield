import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiRequest } from "../api.js";
import { useAuth } from "../AuthContext.jsx";
import TheoryPostCard from "../components/TheoryPostCard.jsx";
import ProgressFilterBar from "../components/ProgressFilterBar.jsx";
import NewTheoryForm from "../components/NewTheoryForm.jsx";

function MediaPage() {
  // the id comes from the url, e.g. /media/3
  const { id } = useParams();
  const { user } = useAuth();

  const [media, setMedia] = useState(null);
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");
  const [currentProgress, setCurrentProgress] = useState(
    () => Number(localStorage.getItem(`progress-${id}`)) || 0
  );

  function handleProgressChange(value) {
    setCurrentProgress(value);
    // remember the progress so the user doesn't have to set it every time
    localStorage.setItem(`progress-${id}`, value);
  }

  function handlePosted(post) {
    const newPosts = [...posts, post];
    newPosts.sort((a, b) => a.progress_unit - b.progress_unit);
    setPosts(newPosts);
  }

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
  const hiddenCount = posts.filter((post) => post.progress_unit > currentProgress).length;

  return (
    <div>
      <Link to="/">&larr; Back to explore</Link>

      <div className="media-header">
        <span className="media-type">{media.media_type}</span>
        <h1>{media.title}</h1>
        <p className="subtitle">
          {media.total_units} {unit.toLowerCase()}s &middot; {posts.length}{" "}
          {posts.length === 1 ? "theory" : "theories"}
        </p>
      </div>

      <ProgressFilterBar
        value={currentProgress}
        max={media.total_units}
        unit={unit}
        onChange={handleProgressChange}
      />

      {user ? (
        <NewTheoryForm media={media} unit={unit} onPosted={handlePosted} />
      ) : (
        <p>
          <Link to="/login" state={{ from: `/media/${id}` }}>
            Log in
          </Link>{" "}
          to share your own theory.
        </p>
      )}

      <h2>Theories</h2>
      {posts.length === 0 && <p>No theories yet. Be the first one!</p>}
      {hiddenCount > 0 && (
        <p className="subtitle">
          {hiddenCount} {hiddenCount === 1 ? "theory is" : "theories are"} hidden because they are
          ahead of you.
        </p>
      )}

      {posts.map((post) => (
        <TheoryPostCard
          key={post.id}
          post={post}
          unit={unit}
          currentProgress={currentProgress}
        />
      ))}
    </div>
  );
}

export default MediaPage;

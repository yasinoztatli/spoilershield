import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api.js";
import { useAuth } from "../AuthContext.jsx";
import EditPostForm from "../components/EditPostForm.jsx";

function MyPostsPage() {
  const { user } = useAuth();

  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");
  // id of the post that is being edited, null when nothing is
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    if (!user) {
      return;
    }
    apiRequest("/posts/mine")
      .then((data) => setPosts(data))
      .catch((err) => setError(err.message));
  }, [user]);

  function handleSaved(updated) {
    // keep the title fields from the list, the server only sends the post back
    setPosts(posts.map((post) => (post.id === updated.id ? { ...post, ...updated } : post)));
    setEditingId(null);
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this theory?")) {
      return;
    }

    try {
      await apiRequest(`/posts/${id}`, "DELETE");
      setPosts(posts.filter((post) => post.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  if (!user) {
    return (
      <p>
        <Link to="/login" state={{ from: "/my-posts" }}>
          Log in
        </Link>{" "}
        to see your theories.
      </p>
    );
  }

  return (
    <div>
      <h1>My Posts</h1>
      {error && <p className="error">{error}</p>}
      {posts.length === 0 && !error && <p>You haven't posted any theories yet.</p>}

      {posts.map((post) => (
        <div className="post-card" key={post.id}>
          <div className="post-meta">
            <Link to={`/media/${post.media_id}`}>{post.title}</Link>
            <span className="progress-tag">
              {post.media_type === "Movie" ? "Minute" : "Episode"} {post.progress_unit}
            </span>
          </div>

          {editingId === post.id ? (
            <EditPostForm
              post={post}
              onSaved={handleSaved}
              onCancel={() => setEditingId(null)}
            />
          ) : (
            <>
              <h3>{post.heading}</h3>
              <p>{post.content}</p>

              <div className="post-actions">
                <button onClick={() => setEditingId(post.id)}>Edit</button>
                <button className="delete-button" onClick={() => handleDelete(post.id)}>
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default MyPostsPage;

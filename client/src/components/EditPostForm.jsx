import { useState } from "react";
import { apiRequest } from "../api.js";

function EditPostForm({ post, onSaved, onCancel }) {
  const [progress, setProgress] = useState(post.progress_unit);
  const [heading, setHeading] = useState(post.heading);
  const [content, setContent] = useState(post.content);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const updated = await apiRequest(`/posts/${post.id}`, "PUT", {
        progress_unit: progress,
        heading,
        content,
      });
      onSaved(updated);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="edit-form" onSubmit={handleSubmit}>
      <label>
        {post.media_type === "Movie" ? "Minute" : "Episode"}
        <input
          type="number"
          min="1"
          value={progress}
          onChange={(e) => setProgress(e.target.value)}
        />
      </label>

      <label>
        Heading
        <input value={heading} onChange={(e) => setHeading(e.target.value)} />
      </label>

      <label>
        Theory
        <textarea rows="4" value={content} onChange={(e) => setContent(e.target.value)} />
      </label>

      {error && <p className="error">{error}</p>}

      <div className="post-actions">
        <button type="submit">Save</button>
        <button type="button" className="secondary-button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default EditPostForm;

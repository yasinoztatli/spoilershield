import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { apiRequest } from "../api.js";

function NewTheoryForm({ media, unit, onPosted }) {
  const location = useLocation();

  // if the login expired last time, the unsent theory was saved here
  const draftKey = `draft-${media.id}`;
  const draft = JSON.parse(sessionStorage.getItem(draftKey) || "{}");

  const [progress, setProgress] = useState(draft.progress || "");
  const [heading, setHeading] = useState(draft.heading || "");
  const [content, setContent] = useState(draft.content || "");
  const [error, setError] = useState("");
  const [sessionExpired, setSessionExpired] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSessionExpired(false);

    try {
      const post = await apiRequest("/posts", "POST", {
        media_id: media.id,
        progress_unit: progress,
        heading,
        content,
      });

      sessionStorage.removeItem(draftKey);
      setProgress("");
      setHeading("");
      setContent("");
      onPosted(post);
    } catch (err) {
      if (err.status === 401) {
        // keep the text so the user can send it after logging in again
        sessionStorage.setItem(draftKey, JSON.stringify({ progress, heading, content }));
        setSessionExpired(true);
      } else {
        setError(err.message);
      }
    }
  }

  return (
    <form className="theory-form" onSubmit={handleSubmit}>
      <h3>Share a theory</h3>

      <label>
        {unit}
        <input
          type="number"
          min="1"
          max={media.total_units}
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
      {sessionExpired && (
        <p className="error">
          Your session has expired.{" "}
          <Link to="/login" state={{ from: location.pathname }}>
            Log in again
          </Link>{" "}
          and your theory will still be here.
        </p>
      )}

      <button type="submit">Post theory</button>
    </form>
  );
}

export default NewTheoryForm;

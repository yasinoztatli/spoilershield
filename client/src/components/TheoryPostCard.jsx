import { useState } from "react";

function TheoryPostCard({ post, unit, currentProgress }) {
  const [revealed, setRevealed] = useState(false);

  // a post is a spoiler if it's about a point the user hasn't reached yet
  const isSpoiler = post.progress_unit > currentProgress && !revealed;

  return (
    <div className="post-card">
      <div className="post-meta">
        <span className="progress-tag">
          {unit} {post.progress_unit}
        </span>
        <span>by @{post.username}</span>
      </div>

      <div className={isSpoiler ? "blurred" : ""}>
        <h3>{post.heading}</h3>
        <p>{post.content}</p>
      </div>

      {isSpoiler && (
        <button className="reveal-button" onClick={() => setRevealed(true)}>
          Reveal Spoiler Anyway
        </button>
      )}
    </div>
  );
}

export default TheoryPostCard;

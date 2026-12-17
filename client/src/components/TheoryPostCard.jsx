function TheoryPostCard({ post, unit }) {
  return (
    <div className="post-card">
      <div className="post-meta">
        <span className="progress-tag">
          {unit} {post.progress_unit}
        </span>
        <span>by @{post.username}</span>
      </div>

      <h3>{post.heading}</h3>
      <p>{post.content}</p>
    </div>
  );
}

export default TheoryPostCard;

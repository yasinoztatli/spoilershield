import { Link } from "react-router-dom";

function MediaCard({ media }) {
  const unit = media.media_type === "Movie" ? "minutes" : "episodes";

  return (
    <Link to={`/media/${media.id}`} className="media-card">
      <span className="media-type">{media.media_type}</span>
      <h3>{media.title}</h3>
      <p>
        {media.total_units} {unit}
      </p>
      <p className="theory-count">{media.theory_count} theories</p>
    </Link>
  );
}

export default MediaCard;

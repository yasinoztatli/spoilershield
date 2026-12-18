import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="not-found">
      <h1>Page not found</h1>
      <p>The page you are looking for doesn't exist.</p>
      <Link to="/">Go back to explore</Link>
    </div>
  );
}

export default NotFoundPage;

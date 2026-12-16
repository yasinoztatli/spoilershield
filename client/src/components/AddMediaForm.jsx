import { useState } from "react";
import { apiRequest } from "../api.js";

function AddMediaForm({ onAdded }) {
  const [title, setTitle] = useState("");
  const [mediaType, setMediaType] = useState("TV Series");
  const [totalUnits, setTotalUnits] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const media = await apiRequest("/media", "POST", {
        title,
        media_type: mediaType,
        total_units: totalUnits,
      });
      onAdded(media);
      setTitle("");
      setTotalUnits("");
    } catch (err) {
      // inputs are only cleared on success, so nothing typed is lost here
      setError(err.message);
    }
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>Add a new title</h3>

      <div className="add-form-fields">
        <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />

        <select value={mediaType} onChange={(e) => setMediaType(e.target.value)}>
          <option value="TV Series">TV Series</option>
          <option value="Movie">Movie</option>
        </select>

        <input
          type="number"
          min="1"
          placeholder={mediaType === "Movie" ? "Length in minutes" : "Number of episodes"}
          value={totalUnits}
          onChange={(e) => setTotalUnits(e.target.value)}
        />

        <button type="submit">Add</button>
      </div>

      {error && <p className="error">{error}</p>}
    </form>
  );
}

export default AddMediaForm;

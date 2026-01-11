import { memo, useCallback } from "react";
import "./SortBar.css";

const SortBar = memo(function SortBar({ sortBy, onSortChange }) {
  const handleSortChange = useCallback(
    (e) => {
      onSortChange(e.target.value);
    },
    [onSortChange]
  );

  return (
    <div className="sort-bar">
      <label htmlFor="sort-select">Sort by:</label>
      <select
        id="sort-select"
        value={sortBy}
        onChange={handleSortChange}
        className="sort-select"
        aria-label="Sort blog posts"
      >
        <option value="date-desc">📅 Newest First</option>
        <option value="date-asc">📅 Oldest First</option>
        <option value="title-asc">A-Z Title</option>
        <option value="title-desc">Z-A Title</option>
        <option value="author-asc">👤 Author (A-Z)</option>
      </select>
    </div>
  );
});

export default SortBar;

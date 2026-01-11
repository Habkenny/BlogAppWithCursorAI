import { memo, useCallback } from "react";
import "./SearchBar.css";

const SearchBar = memo(function SearchBar({ searchTerm, onSearchChange }) {
  const handleClear = useCallback(() => {
    onSearchChange("");
  }, [onSearchChange]);

  return (
    <div className="search-bar">
      <label htmlFor="search-input" className="sr-only">
        Search blog posts
      </label>
      <input
        id="search-input"
        type="text"
        placeholder="🔍 Search posts..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-input"
        aria-label="Search blog posts by title, author, or category"
      />
      {searchTerm && (
        <button
          className="clear-search"
          onClick={handleClear}
          title="Clear search"
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
});

export default SearchBar;

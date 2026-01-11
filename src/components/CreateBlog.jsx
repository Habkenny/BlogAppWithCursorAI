import { useState, memo, useCallback } from "react";
import "./CreateBlog.css";

const CATEGORIES = [
  "Technology",
  "Design",
  "Business",
  "Travel",
  "Lifestyle",
  "Food",
  "Education",
  "Other",
];

const CreateBlog = memo(function CreateBlog({ onCreateBlog, onCancel }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      setError("");

      if (!title.trim() || !author.trim() || !content.trim()) {
        setError("Please fill in all required fields");
        return;
      }

      if (title.length > 200) {
        setError("Title must be less than 200 characters");
        return;
      }

      if (author.length > 100) {
        setError("Author name must be less than 100 characters");
        return;
      }

      onCreateBlog({
        title: title.trim(),
        author: author.trim(),
        category: category.trim(),
        excerpt: excerpt.trim() || content.substring(0, 100),
        content: content.trim(),
      });

      // Reset form
      setTitle("");
      setAuthor("");
      setCategory("");
      setExcerpt("");
      setContent("");
    },
    [onCreateBlog, title, author, content, category, excerpt]
  );

  return (
    <form className="create-blog" onSubmit={handleSubmit}>
      <h3>Create New Post</h3>

      {error && (
        <div className="error-message" role="alert">
          {error}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="title">
          Title <span aria-label="required">*</span> (max 200 chars)
        </label>
        <input
          id="title"
          type="text"
          placeholder="Enter blog title"
          value={title}
          onChange={(e) => setTitle(e.target.value.slice(0, 200))}
          required
          maxLength="200"
          aria-describedby="title-count"
        />
        <span className="char-count" id="title-count">
          {title.length}/200
        </span>
      </div>

      <div className="form-group">
        <label htmlFor="author">
          Author <span aria-label="required">*</span> (max 100 chars)
        </label>
        <input
          id="author"
          type="text"
          placeholder="Your name"
          value={author}
          onChange={(e) => setAuthor(e.target.value.slice(0, 100))}
          required
          maxLength="100"
          aria-describedby="author-count"
        />
        <span className="char-count" id="author-count">
          {author.length}/100
        </span>
      </div>

      <div className="form-group">
        <label htmlFor="category">Category</label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select a category</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="excerpt">Excerpt (optional)</label>
        <input
          id="excerpt"
          type="text"
          placeholder="Brief summary (optional)"
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="content">
          Content <span aria-label="required">*</span> (Supports Markdown)
        </label>
        <textarea
          id="content"
          placeholder="Write your blog content here... (Markdown supported)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          rows="6"
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-submit">
          ✓ Post
        </button>
        <button type="button" className="btn-cancel" onClick={onCancel}>
          ✕ Cancel
        </button>
      </div>
    </form>
  );
});

export default CreateBlog;

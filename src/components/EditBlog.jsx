import { useState } from "react";
import "./EditBlog.css";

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

export default function EditBlog({ blog, onUpdateBlog, onCancel }) {
  const [title, setTitle] = useState(blog.title);
  const [author, setAuthor] = useState(blog.author);
  const [category, setCategory] = useState(blog.category || "");
  const [excerpt, setExcerpt] = useState(blog.excerpt);
  const [content, setContent] = useState(blog.content);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !author.trim() || !content.trim()) {
      alert("Please fill in all required fields");
      return;
    }

    if (title.length > 200) {
      alert("Title must be less than 200 characters");
      return;
    }

    if (author.length > 100) {
      alert("Author name must be less than 100 characters");
      return;
    }

    onUpdateBlog({
      ...blog,
      title: title.trim(),
      author: author.trim(),
      category: category.trim(),
      excerpt: excerpt.trim() || content.substring(0, 100),
      content: content.trim(),
    });
  };

  return (
    <form className="edit-blog" onSubmit={handleSubmit}>
      <h3>Edit Post</h3>

      <div className="form-group">
        <label htmlFor="edit-title">Title * (max 200 chars)</label>
        <input
          id="edit-title"
          type="text"
          placeholder="Enter blog title"
          value={title}
          onChange={(e) => setTitle(e.target.value.slice(0, 200))}
          required
          maxLength="200"
        />
        <span className="char-count">{title.length}/200</span>
      </div>

      <div className="form-group">
        <label htmlFor="edit-author">Author * (max 100 chars)</label>
        <input
          id="edit-author"
          type="text"
          placeholder="Your name"
          value={author}
          onChange={(e) => setAuthor(e.target.value.slice(0, 100))}
          required
          maxLength="100"
        />
        <span className="char-count">{author.length}/100</span>
      </div>

      <div className="form-group">
        <label htmlFor="edit-category">Category</label>
        <select
          id="edit-category"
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
        <label htmlFor="edit-excerpt">Excerpt (optional)</label>
        <input
          id="edit-excerpt"
          type="text"
          placeholder="Brief summary (optional)"
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="edit-content">Content * (Supports Markdown)</label>
        <textarea
          id="edit-content"
          placeholder="Write your blog content here... (Markdown supported)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          rows="8"
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-submit">
          ✓ Update
        </button>
        <button type="button" className="btn-cancel" onClick={onCancel}>
          ✕ Cancel
        </button>
      </div>
    </form>
  );
}

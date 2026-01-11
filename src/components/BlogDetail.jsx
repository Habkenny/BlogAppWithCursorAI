import { useState } from "react";
import ReactMarkdown from "react-markdown";
import "./BlogDetail.css";

export default function BlogDetail({
  blog,
  onDelete,
  onEdit,
  onBack,
  onAddComment,
}) {
  const [commentAuthor, setCommentAuthor] = useState("");
  const [commentText, setCommentText] = useState("");

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentAuthor.trim() || !commentText.trim()) {
      alert("Please enter both name and comment");
      return;
    }
    onAddComment(blog.id, { author: commentAuthor, text: commentText });
    setCommentAuthor("");
    setCommentText("");
  };

  return (
    <article className="blog-detail">
      <div className="blog-header">
        <h1>{blog.title}</h1>
        <div className="blog-meta">
          <span className="author">By {blog.author}</span>
          <span className="date">
            {new Date(blog.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
          {blog.category && (
            <span className="category-tag">{blog.category}</span>
          )}
        </div>
      </div>

      <div className="blog-content">
        <ReactMarkdown>{blog.content}</ReactMarkdown>
      </div>

      <div className="blog-actions">
        <button className="btn btn-secondary" onClick={onBack}>
          ← Back
        </button>
        <button className="btn btn-primary" onClick={onEdit}>
          ✎ Edit
        </button>
        <button
          className="btn btn-danger"
          onClick={() => {
            if (window.confirm("Are you sure you want to delete this post?")) {
              onDelete(blog.id);
            }
          }}
        >
          🗑️ Delete
        </button>
      </div>

      {/* Comments Section */}
      <section className="comments-section">
        <h3>Comments ({blog.comments.length})</h3>

        {/* Display Comments */}
        {blog.comments.length > 0 && (
          <div className="comments-list">
            {blog.comments.map((comment) => (
              <div key={comment.id} className="comment">
                <div className="comment-header">
                  <strong>{comment.author}</strong>
                  <span className="comment-date">
                    {new Date(comment.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </div>
                <p className="comment-text">{comment.text}</p>
              </div>
            ))}
          </div>
        )}

        {/* Add Comment Form */}
        <form className="add-comment-form" onSubmit={handleAddComment}>
          <h4>Leave a Comment</h4>
          <div className="form-group">
            <input
              type="text"
              placeholder="Your name"
              value={commentAuthor}
              onChange={(e) => setCommentAuthor(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <textarea
              placeholder="Your comment..."
              rows="3"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-submit">
            Post Comment
          </button>
        </form>
      </section>
    </article>
  );
}

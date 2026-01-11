import { memo } from "react";
import "./BlogList.css";

const BlogList = memo(function BlogList({ blogs, selectedBlog, onSelectBlog }) {
  const handleKeyDown = (e, blog) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelectBlog(blog);
    }
  };

  return (
    <div className="blog-list" role="list" aria-label="Blog posts list">
      {blogs.map((blog) => (
        <article
          key={blog.id}
          className={`blog-item ${
            selectedBlog?.id === blog.id ? "active" : ""
          }`}
          onClick={() => onSelectBlog(blog)}
          onKeyDown={(e) => handleKeyDown(e, blog)}
          role="listitem"
          tabIndex={0}
          aria-current={selectedBlog?.id === blog.id ? "true" : "false"}
          aria-label={`${blog.title} by ${blog.author}`}
        >
          <h4>{blog.title}</h4>
          <div className="blog-meta-list" aria-label="Blog metadata">
            <span className="blog-author">{blog.author}</span>
            <span className="blog-date">
              {new Date(blog.date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
          {blog.category && (
            <span
              className="blog-category"
              aria-label={`Category: ${blog.category}`}
            >
              {blog.category}
            </span>
          )}
        </article>
      ))}
    </div>
  );
});

export default BlogList;

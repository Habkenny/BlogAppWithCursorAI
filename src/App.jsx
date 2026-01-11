import { useState, useEffect, useCallback } from "react";
import BlogList from "./components/BlogList";
import BlogDetail from "./components/BlogDetail";
import CreateBlog from "./components/CreateBlog";
import EditBlog from "./components/EditBlog";
import SearchBar from "./components/SearchBar";
import SortBar from "./components/SortBar";
import "./App.css";

// Logger utility for production
const logger = {
  error: (message, error) => {
    if (process.env.NODE_ENV === "development") {
      console.error(message, error);
    }
    // In production, you could send to an error tracking service
  },
  warn: (message) => {
    if (process.env.NODE_ENV === "development") {
      console.warn(message);
    }
  },
};

const DEFAULT_BLOGS = [
  {
    id: 1,
    title: "Getting Started with React",
    author: "John Doe",
    date: "2024-01-15",
    category: "Technology",
    excerpt:
      "Learn the basics of React and how to build dynamic web applications.",
    content:
      "React is a JavaScript library for building user interfaces with reusable components. It uses a virtual DOM to efficiently update the UI and follows a component-based architecture. With React, you can create single-page applications that are fast, responsive, and easy to maintain.",
    comments: [
      {
        id: 1,
        author: "Alice",
        text: "Great introduction!",
        date: "2024-01-16",
      },
    ],
  },
  {
    id: 2,
    title: "CSS Best Practices",
    author: "Jane Smith",
    date: "2024-01-10",
    category: "Design",
    excerpt:
      "Discover the best practices for writing clean and maintainable CSS code.",
    content:
      "CSS (Cascading Style Sheets) is essential for styling web applications. Some best practices include using a consistent naming convention, organizing your styles logically, avoiding excessive nesting, and leveraging CSS variables for better maintainability. Modern CSS features like Grid and Flexbox make layout design more intuitive.",
    comments: [],
  },
  {
    id: 3,
    title: "JavaScript Async Programming",
    author: "Mike Johnson",
    date: "2024-01-05",
    category: "Technology",
    excerpt:
      "Master async/await and promises for better asynchronous JavaScript code.",
    content:
      "Asynchronous programming is crucial for handling operations like API calls, file reading, and timers. JavaScript provides several ways to handle async operations: callbacks, promises, and async/await. The modern async/await syntax makes asynchronous code look and behave more like synchronous code, making it easier to understand and debug.",
    comments: [],
  },
];

export default function App() {
  const [blogs, setBlogs] = useState(() => {
    try {
      const saved = localStorage.getItem("blogs");
      return saved ? JSON.parse(saved) : DEFAULT_BLOGS;
    } catch (error) {
      logger.error("Failed to load blogs from localStorage", error);
      return DEFAULT_BLOGS;
    }
  });

  const [selectedBlog, setSelectedBlog] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("date-desc");

  // Persist blogs to localStorage with error handling
  useEffect(() => {
    try {
      localStorage.setItem("blogs", JSON.stringify(blogs));
    } catch (error) {
      logger.error("Failed to save blogs to localStorage", error);
      // Gracefully handle storage quota exceeded
      if (error.name === "QuotaExceededError") {
        logger.warn(
          "LocalStorage quota exceeded. Some changes may not be saved."
        );
      }
    }
  }, [blogs]);

  const handleCreateBlog = useCallback(
    (newBlog) => {
      try {
        const blog = {
          ...newBlog,
          id: Math.max(...blogs.map((b) => b.id), 0) + 1,
          date: new Date().toISOString().split("T")[0],
          comments: [],
        };
        setBlogs([blog, ...blogs]);
        setShowCreateForm(false);
      } catch (error) {
        logger.error("Failed to create blog", error);
        alert("Failed to create blog. Please try again.");
      }
    },
    [blogs]
  );

  const handleEditBlog = useCallback((updatedBlog) => {
    try {
      setBlogs((prevBlogs) =>
        prevBlogs.map((blog) =>
          blog.id === updatedBlog.id ? updatedBlog : blog
        )
      );
      setSelectedBlog(updatedBlog);
      setEditingBlog(null);
    } catch (error) {
      logger.error("Failed to edit blog", error);
      alert("Failed to update blog. Please try again.");
    }
  }, []);

  const handleDeleteBlog = useCallback((id) => {
    if (!window.confirm("Are you sure? This action cannot be undone.")) {
      return;
    }
    try {
      setBlogs((prevBlogs) => prevBlogs.filter((blog) => blog.id !== id));
      setSelectedBlog(null);
    } catch (error) {
      logger.error("Failed to delete blog", error);
      alert("Failed to delete blog. Please try again.");
    }
  }, []);

  const handleAddComment = useCallback((blogId, comment) => {
    try {
      // Sanitize comment input
      const sanitizedComment = {
        author: String(comment.author || "")
          .trim()
          .slice(0, 100),
        text: String(comment.text || "")
          .trim()
          .slice(0, 1000),
      };

      if (!sanitizedComment.author || !sanitizedComment.text) {
        alert("Please provide both name and comment.");
        return;
      }

      setBlogs((prevBlogs) =>
        prevBlogs.map((blog) =>
          blog.id === blogId
            ? {
                ...blog,
                comments: [
                  ...blog.comments,
                  {
                    id: Date.now(),
                    ...sanitizedComment,
                    date: new Date().toISOString().split("T")[0],
                  },
                ],
              }
            : blog
        )
      );
    } catch (error) {
      logger.error("Failed to add comment", error);
      alert("Failed to add comment. Please try again.");
    }
  }, []);

  // Filter and sort blogs
  const filteredBlogs = blogs.filter((blog) => {
    const term = searchTerm.toLowerCase();
    return (
      blog.title.toLowerCase().includes(term) ||
      blog.author.toLowerCase().includes(term) ||
      blog.category.toLowerCase().includes(term) ||
      blog.content.toLowerCase().includes(term)
    );
  });

  const sortedBlogs = [...filteredBlogs].sort((a, b) => {
    switch (sortBy) {
      case "date-desc":
        return new Date(b.date) - new Date(a.date);
      case "date-asc":
        return new Date(a.date) - new Date(b.date);
      case "title-asc":
        return a.title.localeCompare(b.title);
      case "title-desc":
        return b.title.localeCompare(a.title);
      case "author-asc":
        return a.author.localeCompare(b.author);
      default:
        return 0;
    }
  });

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>📝 Habtech Blog</h1>
          <p>Share your thoughts and ideas</p>
        </div>
      </header>

      <div className="container">
        <aside className="sidebar">
          <button
            className={`new-blog-btn ${
              showCreateForm || editingBlog ? "active" : ""
            }`}
            onClick={() => {
              setShowCreateForm(!showCreateForm);
              setEditingBlog(null);
              setSelectedBlog(null);
            }}
          >
            ✚ New Post
          </button>

          {showCreateForm && (
            <CreateBlog
              onCreateBlog={handleCreateBlog}
              onCancel={() => setShowCreateForm(false)}
            />
          )}

          {editingBlog && (
            <EditBlog
              blog={editingBlog}
              onUpdateBlog={handleEditBlog}
              onCancel={() => setEditingBlog(null)}
            />
          )}

          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          <SortBar sortBy={sortBy} onSortChange={setSortBy} />

          <div className="blog-list-sidebar">
            <h3>Posts {searchTerm && `(${sortedBlogs.length} found)`}</h3>
            {sortedBlogs.length === 0 ? (
              <div className="no-results">
                {searchTerm
                  ? `No posts match "${searchTerm}"`
                  : "No posts yet. Create one to get started!"}
              </div>
            ) : (
              <BlogList
                blogs={sortedBlogs}
                selectedBlog={selectedBlog}
                onSelectBlog={(blog) => {
                  setSelectedBlog(blog);
                  setShowCreateForm(false);
                  setEditingBlog(null);
                }}
              />
            )}
          </div>
        </aside>

        <main className="main-content">
          {selectedBlog ? (
            editingBlog ? (
              <EditBlog
                blog={editingBlog}
                onUpdateBlog={(updatedBlog) => {
                  handleEditBlog(updatedBlog);
                  setEditingBlog(null);
                }}
                onCancel={() => setEditingBlog(null)}
              />
            ) : (
              <BlogDetail
                blog={selectedBlog}
                onDelete={handleDeleteBlog}
                onEdit={() => setEditingBlog(selectedBlog)}
                onBack={() => setSelectedBlog(null)}
                onAddComment={handleAddComment}
              />
            )
          ) : (
            <div className="empty-state">
              <h2>Welcome to Habtech Blog</h2>
              <p>Select a post to read or create a new one to get started!</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllBlogs } from "../services/api"; 
import Header from "./Header";
import "../styles/LandingPage.css";

function LandingPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [likes, setLikes] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    getAllBlogs()
      .then((response) => {
        setBlogs(response.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load blogs");
        setLoading(false);
      });
  }, []);

  const handleLike = (id) => {
    setLikes((prev) => ({
      ...prev,
      [id]: prev[id] ? prev[id] + 1 : 1,
    }));
  };

  if (loading) return <div className="loading">Loading blogs...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="landing-page">
      {/* <header>
        <div className="logo">BlogNest</div>
        <div className="login-button" onClick={() => navigate("/blog")}>
          Write
        </div>
        <div className="login-button" onClick={() => navigate("/login")}>
          Login
        </div>
      </header> */}
      <Header />

      <h1>All Blogs</h1>
      <div className="blogs-container">
        {blogs.length === 0 ? (
          <p>No blogs found</p>
        ) : (
          blogs.map((blog) => (
            <div className="blog-card" key={blog.id}>
              <h2>{blog.title}</h2>
              <p>{blog.content}</p>
              <div className="blog-info">
                <span>
                  Posted by: <strong>{blog.user.userName}</strong>
                </span>
                <span> | Created at: {new Date(blog.created_at).toLocaleString()}</span>
              </div>
              <div className="blog-actions">
                <button onClick={() => handleLike(blog.id)}>
                  Like ({likes[blog.id] || 0})
                </button>
                <input type="text" placeholder="Add a comment..." />
                <button>Comment</button>
              </div>
            </div>
          ))
        )}
      </div>

      <footer>
        <p>About BlogNest: This is a platform for sharing and learning from blogs.</p>
      </footer>
    </div>
  );
}

export default LandingPage;

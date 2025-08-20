import React from "react";
import '../styles/LandingPage.css';


function BlogCard({ blog }) {
  return (
    <div className="blog-card">
      <h2>{blog.title}</h2>
      <p>{blog.content}</p>
      <p className="author">Posted by: {blog.author}</p>
    </div>
  );
}

export default BlogCard;

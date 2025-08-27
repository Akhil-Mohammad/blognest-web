// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { writeBlog } from "../services/api"; // ✅ Import API from api.js
// import "../styles/Writeblog.css";

// const WriteBlog = () => {
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");
//   const [image, setImage] = useState(null);
//   const navigate = useNavigate();

//   const user = JSON.parse(localStorage.getItem("user"));
//   const userId = user?.userId;

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!userId) {
//       alert("Please login first!");
//       navigate("/login");
//       return;
//     }

//     // Prepare form data
//     const formData = new FormData();
//     formData.append("title", title);
//     formData.append("content", content);
//     formData.append("created_at", new Date().toISOString());
//     formData.append("image", image);
//     formData.append("user.id", userId);

//     try {
//       const response = await writeBlog(formData);

//       if (response.status === 200 || response.status === 201) {
//         alert("🎉 Blog created successfully!");
//         setTitle("");
//         setContent("");
//         setImage(null);
//         navigate("/"); // Redirect to home
//       }
//     } catch (error) {
//       console.error("Error creating blog:", error);
//       alert("Failed to create blog! Please try again.");
//     }
//   };

//   return (
//     <div className="write-blog-container">
//       <div className="write-blog-card">
//         <h2 className="write-blog-title">✍️ Write a New Blog</h2>
//         <form onSubmit={handleSubmit} className="write-blog-form" encType="multipart/form-data">
//           <input
//             type="text"
//             placeholder="Enter blog title"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             required
//             className="input-field"
//           />

//           <textarea
//             placeholder="Write your amazing content here..."
//             value={content}
//             onChange={(e) => setContent(e.target.value)}
//             required
//             className="textarea-field"
//           />

//           <div className="file-input-wrapper">
//             <input
//               type="file"
//               accept="image/*"
//               onChange={(e) => setImage(e.target.files[0])}
//               className="file-input"
//               required
//             />
//           </div>

//           <button type="submit" className="publish-btn">
//             🚀 Publish Blog
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default WriteBlog;


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { writeBlog } from "../services/api";
import "../styles/Writeblog.css";

const WriteBlog = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.userId;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userId) {
      alert("Please login first!");
      navigate("/login");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    formData.append("created_at", new Date().toISOString());
    formData.append("image", image);
    formData.append("user.id", userId);

    try {
      const response = await writeBlog(formData);

      if (response.status === 200 || response.status === 201) {
        alert("🎉 Blog created successfully!");
        setTitle("");
        setContent("");
        setImage(null);
        navigate("/");
      }
    } catch (error) {
      console.error("Error creating blog:", error);
      alert("⚠ Failed to create blog! Please try again.");
    }
  };

  return (
    <div className="write-blog-container">
      <div className="write-blog-card">
        <h2 className="write-blog-title">✍️ Write a New Blog</h2>
        <form onSubmit={handleSubmit} className="write-blog-form" encType="multipart/form-data">
          <input
            type="text"
            placeholder="Enter blog title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="input-field"
          />

          <textarea
            placeholder="Write your amazing content here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            className="textarea-field"
          />

          <div className="file-input-wrapper">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              className="file-input"
              required
            />
          </div>

          <button type="submit" className="publish-btn">
            🚀 Publish Blog
          </button>
        </form>
      </div>
    </div>
  );
};

export default WriteBlog;

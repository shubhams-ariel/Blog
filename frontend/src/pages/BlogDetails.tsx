import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import blogAPI from "../services/blogApi";
import { toast } from "react-toastify";

const BlogDetail: React.FC = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const currentUserId = localStorage.getItem("userId");
  const currentUserRole = localStorage.getItem("role");

  useEffect(() => {
    const fetchBlog = async () => {
      if (!id) return;
      try {
        const res = await blogAPI.getById(id);
        setBlog(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id]);

  const handleDelete = async () => {
    if (!id) return;
    if (!window.confirm("Are you sure you want to delete this blog?")) return;

    try {
      await blogAPI.delete(id);
      toast.success("Blog deleted successfully!");
      navigate("/blogs");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete blog");
    }
  };

  if (loading) return <p className="text-center mt-20 text-gray-500">Loading blog...</p>;
  if (!blog) return <p className="text-center mt-20 text-gray-500">Blog not found</p>;

  const canEditOrDelete = currentUserId === blog.author.id || currentUserRole === "admin"; ;

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
     
      <div className="flex justify-between items-center mb-5">
        <Link to="/blogs" className="text-blue-600 hover:underline">
          ← Back to Blogs
        </Link>
        {canEditOrDelete && (
          <div className="flex gap-3">
            <Link
              to={`/blogs/${blog._id}/edit`}
              className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 transition"
            >
              Edit
            </Link>
            <button
              onClick={handleDelete}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
            >
              Delete
            </button>
          </div>
        )}
      </div>

    
      <h1 className="text-4xl font-bold text-gray-800 mb-4">{blog.title}</h1>

  
      <div className="flex items-center justify-between text-gray-500 text-sm mb-6">
        <span>By: {blog.author?.username || "Unknown"}</span>
        <span>{new Date(blog.createdAt).toLocaleString()}</span>
      </div>

     
      {blog.image && (
        <img
          src={blog.image}
          alt="Blog cover"
          className="rounded-lg mb-6 max-h-96 w-full object-cover shadow-md"
        />
      )}

   
      {blog.tags?.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2">
          {blog.tags.map((tag: string) => (
            <span
              key={tag}
              className="bg-gray-200 px-2 py-1 rounded text-xs"
            >
              {tag}
            </span>
          ))}
        </div>
      )}


      <div
        className="text-gray-700 text-lg leading-relaxed"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      ></div>
    </div>
  );
};

export default BlogDetail;

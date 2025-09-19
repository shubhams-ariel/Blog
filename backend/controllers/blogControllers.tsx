import { Request, Response } from "express";
import Blog from "../models/Blog";
import { AuthRequest } from "../middleware/auth";

export const createBlog = async (req: AuthRequest, res: Response) => {
  try {
    const { title, content, tags, image } = req.body; 
    if (!title || !content) 
      return res.status(400).json({ msg: "Title & content required" });

    if (!req.user) return res.status(401).json({ msg: "Unauthorized" });

    const newBlog = new Blog({
      title,
      content,
      image: image || "",  
      tags: tags || [],
      author: {
        id: req.user.id,
        username: req.user.username || "Unknown",
      },
    });

    await newBlog.save();
    res.status(201).json(newBlog);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

export const getBlogs = async (_req: Request, res: Response) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

export const getBlogById = async (req: Request, res: Response) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ msg: "Blog not found" });
    res.json(blog);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

export const updateBlog = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { title, content, tags, image } = req.body; 

    const blog = await Blog.findById(id);
    if (!blog) return res.status(404).json({ msg: "Blog not found" });

    if (blog.author.id.toString() !== req.user?.id && req.user?.role !== "admin") {
      return res.status(403).json({ msg: "Not authorized" });
    }

    blog.title = title || blog.title;
    blog.content = content || blog.content;
    blog.tags = tags || blog.tags;
    blog.image = image !== undefined ? image : blog.image; 

    await blog.save();

    res.json(blog);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

export const deleteBlog = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const blog = await Blog.findById(id);
    if (!blog) return res.status(404).json({ msg: "Blog not found" });

    if (blog.author.id.toString() !== req.user?.id && req.user?.role !== "admin") {
      return res.status(403).json({ msg: "Not authorized" });
    }

    await blog.deleteOne();
    res.json({ msg: "Blog deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};


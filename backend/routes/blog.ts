import { Router } from "express";
import { authMiddleware } from "../middleware/auth";
import { createBlog, getBlogs, getBlogById,updateBlog, deleteBlog } from "../controllers/blogControllers";

const router = Router();

router.get("/", getBlogs);
router.get("/:id", getBlogById);
router.post("/", authMiddleware, createBlog);
router.put("/:id", authMiddleware, updateBlog); 
router.delete("/:id", authMiddleware, deleteBlog);


export default router;

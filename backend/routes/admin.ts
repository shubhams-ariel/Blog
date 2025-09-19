import { Router } from "express";
import { authMiddleware, adminMiddleware } from "../middleware/auth";
import {
  getUsers,
  updateUserRole,
  deleteUser,
  getTodos,
  deleteTodo,
} from "../controllers/adminControllers";
// import { deleteBlog, getAllBlogs } from "../controllers/blogControllers";


const router = Router();

router.get("/users", authMiddleware, adminMiddleware, getUsers);
router.put("/users/:id/role", authMiddleware, adminMiddleware, updateUserRole);
router.delete("/users/:id", authMiddleware, adminMiddleware, deleteUser);
router.get("/todos", authMiddleware, adminMiddleware, getTodos);
router.delete("/todos/:id", authMiddleware, adminMiddleware, deleteTodo);
// router.get("/blogs", authMiddleware, adminMiddleware, getAllBlogs);
// router.delete("/blogs/:id", authMiddleware, adminMiddleware, deleteBlog);
export default router;

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Todos from "./pages/Todos";
import AdminDashboard from "./pages/AdminDashboard";
import RenderList from "./pages/RenderList";
import ProfileUpload from "./components/ProfileUpload";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import ProtectedRoute from "./routes/ProtectedRoute";
import AdminRoute from "./routes/AdminRoute";
import PublicLayout from "./layouts/PublicLayout";
import PrivateLayout from "./layouts/PrivateLayout";
import BlogList from "./pages/BlogList";
import BlogDetail from "./pages/BlogDetails";
import BlogForm from "./pages/BlogForm";
import AdminBlogList from "./pages/AdminBlogList";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={2000} />
      <Routes>
        <Route path="/" element={<PublicLayout><Signup /></PublicLayout>} />
        <Route path="/login" element={<PublicLayout><Login /></PublicLayout>} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        <Route path="/profile-upload" element={
          <ProtectedRoute>
            <PrivateLayout><ProfileUpload /></PrivateLayout>
          </ProtectedRoute>
        }/>

        <Route path="/dashboard" element={
          <ProtectedRoute>
            <PrivateLayout><Dashboard /></PrivateLayout>
          </ProtectedRoute>
        }/>

        <Route path="/todos" element={
          <ProtectedRoute>
            <PrivateLayout><Todos /></PrivateLayout>
          </ProtectedRoute>
        }/>

        <Route path="/renderlist" element={
          <ProtectedRoute>
            <PrivateLayout><RenderList /></PrivateLayout>
          </ProtectedRoute>
        }/>

        <Route path="/admin" element={
          <AdminRoute>
            <PrivateLayout><AdminDashboard /></PrivateLayout>
          </AdminRoute>
        }/>
          <Route
  path="/blogs"
  element={
    <ProtectedRoute>
      <PrivateLayout>
        <BlogList />
      </PrivateLayout>
    </ProtectedRoute>
  }
/>

<Route
  path="/blogs/new"
  element={
    <ProtectedRoute>
      <PrivateLayout>
        <BlogForm />
      </PrivateLayout>
    </ProtectedRoute>
  }
/>

<Route
  path="/blogs/:id"
  element={
    <ProtectedRoute>
      <PrivateLayout>
        <BlogDetail />
      </PrivateLayout>
    </ProtectedRoute>
  }
/>
<Route
  path="/blogs/:id/edit"
  element={
    <ProtectedRoute>
      <PrivateLayout>
        <BlogForm />
      </PrivateLayout>
    </ProtectedRoute>
  }
/>

<Route
  path="/admin"
  element={
    <AdminRoute>
      <PrivateLayout><AdminDashboard /></PrivateLayout>
    </AdminRoute>
  }
/>

<Route
  path="/admin/blogs"
  element={
    <AdminRoute>
      <PrivateLayout><AdminBlogList /></PrivateLayout>
    </AdminRoute>
  }
/>


      </Routes>
    </BrowserRouter>
  );
};

export default App;

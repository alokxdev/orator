import { Routes, Route } from "react-router-dom";
import LandingPage from "../pages/LandingPage";
import Layout from "../components/layout/Layout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import BlogDetails from "../pages/BlogDetails";
import CreateBlog from "../pages/CreateBlog";
import EditBlog from "../pages/EditBlog";
import Profile from "../pages/Profile";
import UserProfile from "../pages/UserProfile";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router-dom";

export function AppRoutes() {
  const { token } = useAuth();
  return (
    <Routes>
      <Route
        path="/welcome"
        element={token ? <Navigate to="/" /> : <LandingPage />}
      />
      <Route path="/" element={token ? <Layout /> : <Navigate to="/welcome" />}>
        <Route index element={<Home />} />
        <Route path="post/:id" element={<BlogDetails />} />
        <Route path="user/:id" element={<UserProfile />} />

        <Route
          path="create"
          element={
            <ProtectedRoute>
              <CreateBlog />
            </ProtectedRoute>
          }
        />
        <Route
          path="edit/:id"
          element={
            <ProtectedRoute>
              <EditBlog />
            </ProtectedRoute>
          }
        />
        <Route
          path="profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}

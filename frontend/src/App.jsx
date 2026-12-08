import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import PublicLayout from "./components/PublicLayout.jsx";
import Home from "./pages/Home.jsx";
import CourseDetail from "./pages/CourseDetail.jsx";
import BlogPost from "./pages/BlogPost.jsx";
import NotFound from "./pages/NotFound.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import AdminLayout from "./pages/admin/AdminLayout.jsx";
import Dashboard from "./pages/admin/Dashboard.jsx";
import {
  BlogsAdmin,
  BranchesAdmin,
  CategoriesAdmin,
  CoursesAdmin,
  EnquiriesAdmin,
  FaqAdmin,
  SyllabusAdmin,
  TrainingAdmin,
  VideosAdmin,
} from "./pages/admin/AdminPages.jsx";

export default function App() {
  return (
    <Routes>
      {/* Public website. There is no link to the admin login anywhere on these pages. */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/courses/:slug" element={<CourseDetail />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
      </Route>

      {/* Hidden admin entrance. Only people who know this address can open it. */}
      <Route path="/admin-login" element={<AdminLogin />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="categories" element={<CategoriesAdmin />} />
        <Route path="courses" element={<CoursesAdmin />} />
        <Route path="syllabus" element={<SyllabusAdmin />} />
        <Route path="videos" element={<VideosAdmin />} />
        <Route path="training" element={<TrainingAdmin />} />
        <Route path="faq" element={<FaqAdmin />} />
        <Route path="blogs" element={<BlogsAdmin />} />
        <Route path="branches" element={<BranchesAdmin />} />
        <Route path="enquiries" element={<EnquiriesAdmin />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

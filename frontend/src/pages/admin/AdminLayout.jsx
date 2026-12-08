import { NavLink, Outlet, useNavigate } from "react-router-dom";
import Icon from "../../components/Icon.jsx";
import logo from "../../assets/logo.png";
import { useAuth } from "../../context/AuthContext.jsx";
import useFetch from "../../hooks/useFetch.js";

// Services are fixed defaults, so there is no Services page here.
const MENU = [
  ["/admin", "Dashboard", "grid", true],
  ["/admin/enquiries", "Enquiries", "mail", false, true],
  ["/admin/categories", "Categories", "tag"],
  ["/admin/courses", "Courses", "book"],
  ["/admin/syllabus", "Syllabus", "list"],
  ["/admin/videos", "Videos", "video"],
  ["/admin/training", "Training", "cap"],
  ["/admin/faq", "Q and A", "help"],
  ["/admin/blogs", "Blogs", "news"],
  ["/admin/branches", "Branches", "pin"],
];

export default function AdminLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const { data: stats } = useFetch("/dashboard/stats/", {});
  const unread = stats.unread_enquiries || 0;

  const signOut = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="admin">
      <aside className="admin-side">
        <img className="admin-logo" src={logo} alt="Sakthi Software Solutions logo" />
        <div className="admin-tag">Admin panel</div>
        <nav>
          {MENU.map(([to, label, icon, end, badge]) => (
            <NavLink key={to} to={to} end={end} className="side">
              <Icon name={icon} size={20} />
              {label}
              {badge && unread > 0 && <span className="badge">{unread}</span>}
            </NavLink>
          ))}
        </nav>
        <div className="side-spacer" />
        <a className="side" href="/" target="_blank" rel="noreferrer">
          <Icon name="external" size={20} />
          View website
        </a>
        <button className="side" onClick={signOut}>
          <Icon name="logout" size={20} />
          Sign out
        </button>
      </aside>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}

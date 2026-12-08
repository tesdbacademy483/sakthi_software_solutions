import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch.js";

const TILES = [
  ["courses", "Courses"],
  ["unread_enquiries", "New enquiries", true],
  ["training_programs", "Training groups"],
  ["services", "Default services"],
  ["branches", "Branches"],
  ["videos", "Videos"],
  ["faqs", "Q and A"],
  ["posts", "Blogs"],
];

function initials(name) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

export default function Dashboard() {
  const { data: stats, loading, error } = useFetch("/dashboard/stats/", {});
  const enquiries = useFetch("/enquiries/", []);
  const list = Array.isArray(enquiries.data) ? enquiries.data : enquiries.data.results || [];

  return (
    <>
      <div className="admin-head">
        <div>
          <h1 className="hd">Dashboard</h1>
          <p className="muted">Everything on the public website is added and edited here.</p>
        </div>
        <Link className="btn btn-primary" to="/admin/enquiries">Open enquiries</Link>
      </div>
      {error && <p className="form-error">{error}</p>}
      <div className="stat-grid">
        {TILES.map(([key, label, hot], i) => (
          <div key={key} className={`stat lift rise ${hot ? "stat-hot" : ""}`} style={{ animationDelay: `${i * 0.07}s` }}>
            <div className="stat-label">{label}</div>
            <div className="hd stat-value">{loading ? "..." : stats[key] ?? 0}</div>
          </div>
        ))}
      </div>

      <div className="dash-cols">
        <section className="panel">
          <div className="panel-head">
            <h2 className="hd">Latest enquiries</h2>
            <Link className="mini" to="/admin/enquiries" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center" }}>View all</Link>
          </div>
          <div className="recent">
            {list.slice(0, 4).map((e) => (
              <div key={e.id} className="recent-row">
                <span className="avatar hd">{initials(e.name)}</span>
                <div className="recent-main">
                  <div style={{ fontWeight: e.is_read ? 500 : 700 }}>{e.name}</div>
                  <div className="muted">{e.course_interest || e.phone}</div>
                </div>
                <span className="recent-time">{new Date(e.created_at).toLocaleDateString()}</span>
              </div>
            ))}
            {!enquiries.loading && list.length === 0 && <p className="muted">No enquiries yet.</p>}
          </div>
        </section>

        <section className="panel">
          <h2 className="hd">Quick start</h2>
          <ol className="steps">
            <li>Add a <Link to="/admin/categories">category</Link> if you need a new group of courses.</li>
            <li>Add a <Link to="/admin/courses">course</Link>, then its <Link to="/admin/syllabus">syllabus</Link> and <Link to="/admin/videos">videos</Link>.</li>
            <li>Add <Link to="/admin/faq">questions</Link> and <Link to="/admin/blogs">blogs</Link> for the Training section.</li>
            <li>Set both <Link to="/admin/branches">branch</Link> pins so the map on the website is correct.</li>
          </ol>
          <p className="muted">Services are fixed defaults and are not edited here.</p>
        </section>
      </div>
    </>
  );
}

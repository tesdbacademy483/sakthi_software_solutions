import { useMemo, useState } from "react";
import api, { errorText } from "../../api/client.js";
import Icon from "../../components/Icon.jsx";
import useFetch from "../../hooks/useFetch.js";
import CrudPage from "./CrudPage.jsx";

const COURSE_OPTIONS = { endpoint: "/courses/courses/", label: "name", value: "id" };

export function CategoriesAdmin() {
  return (
    <CrudPage
      config={{
        title: "Categories",
        hint: "Groups shown as tabs on the Courses section, for example Database or Cloud.",
        endpoint: "/courses/categories/",
        fields: [
          { name: "name", label: "Category name", required: true },
          { name: "order", label: "Order", type: "number", default: 0, help: "Smaller numbers come first." },
        ],
        columns: [
          { key: "name", label: "Name" },
          { key: "order", label: "Order" },
        ],
      }}
    />
  );
}

export function CoursesAdmin() {
  return (
    <CrudPage
      config={{
        title: "Courses",
        hint: "Add a course here. Then add its syllabus and videos.",
        endpoint: "/courses/courses/",
        fields: [
          { name: "category", label: "Category", type: "select", required: true, optionsFrom: { endpoint: "/courses/categories/", label: "name", value: "id" } },
          { name: "name", label: "Course name", required: true },
          { name: "code", label: "Badge text", help: "Two or three letters shown on the card, for example SQL." },
          { name: "short_description", label: "Short description", required: true },
          { name: "overview", label: "Overview", type: "textarea" },
          { name: "duration", label: "Duration", help: "For example 45 days" },
          { name: "order", label: "Order", type: "number", default: 0 },
          { name: "is_active", label: "Show on website", type: "checkbox" },
        ],
        columns: [
          { key: "name", label: "Course" },
          { key: "category_name", label: "Category" },
          { key: "is_active", label: "Visible", render: (r) => (r.is_active ? "Yes" : "Hidden") },
        ],
      }}
    />
  );
}

export function SyllabusAdmin() {
  const courses = useFetch("/courses/courses/", []);
  const nameOf = (id) => courses.data.find((c) => c.id === id)?.name || id;
  return (
    <CrudPage
      config={{
        title: "Syllabus",
        hint: "Each module has a title and a list of topics. Students see them as open and close sections.",
        endpoint: "/courses/modules/",
        fields: [
          { name: "course", label: "Course", type: "select", required: true, optionsFrom: COURSE_OPTIONS },
          { name: "title", label: "Module title", required: true },
          { name: "topics", label: "Topics", type: "textarea", help: "One topic per line." },
          { name: "order", label: "Order", type: "number", default: 0 },
        ],
        columns: [
          { key: "title", label: "Module" },
          { key: "course", label: "Course", render: (r) => nameOf(r.course) },
          { key: "order", label: "Order" },
        ],
      }}
    />
  );
}

export function VideosAdmin() {
  const courses = useFetch("/courses/courses/", []);
  const nameOf = (id) => courses.data.find((c) => c.id === id)?.name || id;
  return (
    <CrudPage
      config={{
        title: "Videos",
        hint: "Paste a YouTube link, or upload a video file.",
        endpoint: "/courses/videos/",
        multipart: true,
        fields: [
          { name: "course", label: "Course", type: "select", required: true, optionsFrom: COURSE_OPTIONS },
          { name: "title", label: "Video title", required: true },
          { name: "video_url", label: "Video link", type: "url", help: "YouTube or any hosted video link." },
          { name: "video_file", label: "Or upload a file", type: "file", accept: "video/*" },
          { name: "order", label: "Order", type: "number", default: 0 },
        ],
        columns: [
          { key: "title", label: "Video" },
          { key: "course", label: "Course", render: (r) => nameOf(r.course) },
          { key: "video_url", label: "Source", render: (r) => (r.video_url ? "Link" : "File") },
        ],
      }}
    />
  );
}

export function TrainingAdmin() {
  return (
    <CrudPage
      config={{
        title: "Training",
        hint: "The training cards shown on the website.",
        endpoint: "/training/programs/",
        fields: [
          { name: "title", label: "Program title", required: true },
          { name: "description", label: "Description" },
          { name: "items", label: "Topics", help: "Separate with commas, for example SQL, PL/SQL, DBA." },
          { name: "accent_color", label: "Accent color", type: "color", default: "#1D6FE8" },
          { name: "order", label: "Order", type: "number", default: 0 },
          { name: "is_active", label: "Show on website", type: "checkbox" },
        ],
        columns: [
          { key: "title", label: "Program" },
          { key: "items", label: "Topics" },
          { key: "is_active", label: "Visible", render: (r) => (r.is_active ? "Yes" : "Hidden") },
        ],
      }}
    />
  );
}

export function BranchesAdmin() {
  return (
    <CrudPage
      config={{
        title: "Branches",
        hint: "Latitude and longitude place the pin on the website map. In Google Maps, right click a spot and copy the two numbers.",
        endpoint: "/branches/",
        fields: [
          { name: "name", label: "Branch name", required: true },
          { name: "address", label: "Address", type: "textarea", required: true },
          { name: "phone", label: "Phone" },
          { name: "email", label: "Email", type: "email" },
          { name: "latitude", label: "Latitude", type: "number", required: true, help: "Chennai is about 13.0827" },
          { name: "longitude", label: "Longitude", type: "number", required: true, help: "Chennai is about 80.2707" },
          { name: "order", label: "Order", type: "number", default: 0 },
          { name: "is_active", label: "Show on website", type: "checkbox" },
        ],
        columns: [
          { key: "name", label: "Branch" },
          { key: "phone", label: "Phone" },
          { key: "latitude", label: "Pin", render: (r) => `${Number(r.latitude).toFixed(4)}, ${Number(r.longitude).toFixed(4)}` },
        ],
      }}
    />
  );
}

export function FaqAdmin() {
  return (
    <CrudPage
      config={{
        title: "Questions and answers",
        hint: "Interview questions shown in the Training section of the website.",
        endpoint: "/faq/",
        fields: [
          { name: "course", label: "Course", type: "select", optionsFrom: COURSE_OPTIONS, help: "The question appears on this course's card. Leave empty for a general question." },
          { name: "question", label: "Question", required: true },
          { name: "answer", label: "Answer", type: "textarea", required: true },
          { name: "topic", label: "Topic", help: "For example SQL, DBA or AWS." },
          { name: "order", label: "Order", type: "number", default: 0 },
          { name: "is_active", label: "Show on website", type: "checkbox" },
        ],
        columns: [
          { key: "question", label: "Question" },
          { key: "course_name", label: "Course", render: (r) => r.course_name || "General" },
          { key: "is_active", label: "Visible", render: (r) => (r.is_active ? "Yes" : "Hidden") },
        ],
      }}
    />
  );
}

export function BlogsAdmin() {
  return (
    <CrudPage
      config={{
        title: "Blogs",
        hint: "Articles shown in the Training section. Leave a blank line between paragraphs.",
        endpoint: "/blog/",
        fields: [
          { name: "course", label: "Course", type: "select", optionsFrom: COURSE_OPTIONS, help: "The article appears on this course's card. Leave empty for a general article." },
          { name: "title", label: "Title", required: true },
          { name: "excerpt", label: "Short summary", help: "One line shown on the card." },
          { name: "content", label: "Article", type: "textarea", required: true },
          { name: "author", label: "Author", default: "Sakthi Software Solutions" },
          { name: "is_published", label: "Published", type: "checkbox" },
        ],
        columns: [
          { key: "title", label: "Title" },
          { key: "course_name", label: "Course", render: (r) => r.course_name || "General" },
          { key: "is_published", label: "Status", render: (r) => (r.is_published ? "Published" : "Draft") },
        ],
      }}
    />
  );
}

export function EnquiriesAdmin() {
  const { data, loading, error, reload } = useFetch("/enquiries/", []);
  const all = Array.isArray(data) ? data : data.results || [];
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [confirmId, setConfirmId] = useState(null);

  const unread = all.filter((e) => !e.is_read).length;
  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return all.filter((e) => {
      if (filter === "new" && e.is_read) return false;
      if (filter === "read" && !e.is_read) return false;
      if (!q) return true;
      return `${e.name} ${e.phone} ${e.course_interest} ${e.message}`.toLowerCase().includes(q);
    });
  }, [all, filter, search]);

  const toggle = async (row) => {
    try {
      await api.patch(`/enquiries/${row.id}/`, { is_read: !row.is_read });
      reload();
    } catch (e) {
      window.alert(errorText(e));
    }
  };
  const remove = async (row) => {
    await api.delete(`/enquiries/${row.id}/`);
    setConfirmId(null);
    reload();
  };

  const FILTERS = [["all", `All (${all.length})`], ["new", `New (${unread})`], ["read", `Read (${all.length - unread})`]];

  return (
    <>
      <div className="admin-head">
        <div>
          <h1 className="hd">Enquiries</h1>
          <p className="muted">Messages sent from the Contact form on the website.</p>
        </div>
        <div className="filters">
          {FILTERS.map(([id, label]) => (
            <button key={id} className={`filter ${filter === id ? "on" : ""}`} onClick={() => setFilter(id)}>{label}</button>
          ))}
        </div>
      </div>
      <label className="search-box wide">
        <Icon name="search" size={20} />
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, phone, course or message" aria-label="Search enquiries" />
      </label>
      {error && <p className="form-error">{error}</p>}
      <div className="enq-list">
        {rows.map((r, i) => (
          <article key={r.id} className={`enq pop ${r.is_read ? "" : "unread"}`} style={{ animationDelay: `${Math.min(i, 8) * 0.04}s` }}>
            <span className="avatar hd">{r.name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase()}</span>
            <div className="enq-who">
              <div className="enq-name">{r.name}{!r.is_read && <span className="new-pill">New</span>}</div>
              <a href={`tel:${r.phone}`}>{r.phone}</a>
              {r.course_interest && <div><span className="course-pill">{r.course_interest}</span></div>}
            </div>
            <p className="enq-msg">{r.message || <span className="muted">No message.</span>}</p>
            <div className="enq-side">
              <span className="muted">{new Date(r.created_at).toLocaleString()}</span>
              <div>
                <button className="mini" onClick={() => toggle(r)}>{r.is_read ? "Mark new" : "Mark read"}</button>
                {confirmId === r.id ? (
                  <>
                    <button className="mini danger" onClick={() => remove(r)}>Yes, delete</button>
                    <button className="mini" onClick={() => setConfirmId(null)}>Keep</button>
                  </>
                ) : (
                  <button className="mini danger" onClick={() => setConfirmId(r.id)}>Delete</button>
                )}
              </div>
            </div>
          </article>
        ))}
        {!loading && rows.length === 0 && (
          <div className="empty">{all.length ? "No enquiry matches your search or filter." : "No enquiries yet."}</div>
        )}
      </div>
    </>
  );
}

import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { mediaUrl } from "../api/client.js";
import { FALLBACK_FAQS, FALLBACK_POSTS, FALLBACK_VIDEOS } from "../api/fallback.js";
import useFetch from "../hooks/useFetch.js";
import Icon from "./Icon.jsx";

const TABS = [
  { id: "videos", label: "Video tutorials", icon: "video" },
  { id: "qa", label: "Questions and answers", icon: "help" },
  { id: "blogs", label: "Blogs", icon: "news" },
];

const asList = (d) => (Array.isArray(d) ? d : d?.results || []);
const hit = (text, q) => text.toLowerCase().includes(q.trim().toLowerCase());

function VideoPlayer({ video, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={video.title} onClick={onClose}>
      <div className="modal-box pop" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3 className="hd">{video.title}</h3>
          <button className="mini" onClick={onClose} autoFocus>Close</button>
        </div>
        <div className="video-frame">
          {video.embed_url ? (
            <iframe src={`${video.embed_url}?autoplay=1`} title={video.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
          ) : (
            <video className="video-file" src={mediaUrl(video.video_file)} controls autoPlay />
          )}
        </div>
      </div>
    </div>
  );
}

const NOUN = { videos: ["video", "videos"], qa: ["question", "questions"], blogs: ["article", "articles"] };
const GENERAL = { slug: "general", name: "General", code: "All" };

// Group items by course so each course becomes one card.
function groupByCourse(items) {
  const map = new Map();
  items.forEach((it) => {
    const key = it.course_slug || GENERAL.slug;
    if (!map.has(key)) {
      map.set(key, { slug: key, name: it.course_name || GENERAL.name, code: it.course_code || GENERAL.code, items: [] });
    }
    map.get(key).items.push(it);
  });
  return [...map.values()].sort((a, b) => (a.slug === GENERAL.slug) - (b.slug === GENERAL.slug) || a.name.localeCompare(b.name));
}

function CourseCards({ groups, noun, onPick }) {
  return (
    <div className="hub-grid ccards">
      {groups.map((g, i) => (
        <button key={g.slug} className="ccard pop" style={{ animationDelay: `${i * 0.05}s` }} onClick={() => onPick(g.slug)}>
          <span className="ccard-badge hd">{g.code.slice(0, 4)}</span>
          <span className="ccard-name hd">{g.name}</span>
          <span className="ccard-count">{g.items.length} {NOUN[noun][g.items.length === 1 ? 0 : 1]}</span>
          <span className="ccard-go">Open</span>
        </button>
      ))}
    </div>
  );
}

export default function StudyHub() {
  const [tab, setTab] = useState("videos");
  const [query, setQuery] = useState("");
  const [playing, setPlaying] = useState(null);
  const [open, setOpen] = useState(null);
  const [course, setCourse] = useState(null); // slug of the opened course card

  const videos = asList(useFetch("/courses/videos/", FALLBACK_VIDEOS).data);
  const faqs = asList(useFetch("/faq/", FALLBACK_FAQS).data);
  const posts = asList(useFetch("/blog/", FALLBACK_POSTS).data);

  const lists = { videos, qa: faqs, blogs: posts };
  const textOf = {
    videos: (v) => `${v.title} ${v.course_name || ""}`,
    qa: (f) => `${f.question} ${f.answer} ${f.course_name || ""}`,
    blogs: (p) => `${p.title} ${p.excerpt} ${p.course_name || ""}`,
  };

  const groups = useMemo(() => groupByCourse(lists[tab]), [tab, videos, faqs, posts]); // eslint-disable-line react-hooks/exhaustive-deps
  const searching = query.trim().length > 0;
  const current = course ? groups.find((g) => g.slug === course) : null;
  const pool = current ? current.items : lists[tab];
  const shown = useMemo(() => (searching ? pool.filter((x) => hit(textOf[tab](x), query)) : pool), [pool, query, tab]); // eslint-disable-line react-hooks/exhaustive-deps

  const counts = { videos: videos.length, qa: faqs.length, blogs: posts.length };
  const showCards = !current && !searching;

  const pick = (id) => {
    setTab(id);
    setQuery("");
    setOpen(null);
    setCourse(null);
  };

  return (
    <div className="hub">
      <div className="hub-tabs" role="tablist" aria-label="Study guide">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} className={`hub-tab ${tab === t.id ? "on" : ""}`} onClick={() => pick(t.id)}>
            <Icon name={t.icon} size={20} />
            <span>{t.label}</span>
            <b>{counts[t.id]}</b>
          </button>
        ))}
      </div>

      <label className="hub-search">
        <Icon name="search" size={20} />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={current ? `Search ${current.name}` : "Search by course, topic or title"}
          aria-label="Search the study guide"
        />
      </label>

      {current && (
        <div className="hub-crumb">
          <button className="mini" onClick={() => { setCourse(null); setOpen(null); }}>All courses</button>
          <h4 className="hd">{current.name} <span>{current.items.length} {NOUN[tab][current.items.length === 1 ? 0 : 1]}</span></h4>
        </div>
      )}

      <div className="hub-body" key={`${tab}-${course}`}>
        {showCards && groups.length > 0 && <CourseCards groups={groups} noun={tab} onPick={(slug) => { setCourse(slug); setOpen(null); }} />}
        {showCards && groups.length === 0 && (
          <p className="hub-empty">Nothing added yet. New {NOUN[tab][1]} will appear here as soon as they are published.</p>
        )}

        {!showCards && tab === "videos" && (
          <div className="hub-grid">
            {shown.map((v, i) => (
              <button key={v.id} className="vcard pop" style={{ animationDelay: `${i * 0.05}s` }} onClick={() => setPlaying(v)}>
                <span className="vthumb" style={v.thumbnail ? { backgroundImage: `url(${v.thumbnail})` } : undefined}>
                  <span className="vplay"><Icon name="play" size={22} /></span>
                </span>
                <span className="vtitle hd">{v.title}</span>
                <span className="vmeta">{v.course_name}</span>
              </button>
            ))}
            {shown.length === 0 && <p className="hub-empty">No video matches your search.</p>}
          </div>
        )}

        {!showCards && tab === "qa" && (
          <div className="hub-list">
            {shown.map((f, i) => (
              <div key={f.id} className={`qa pop ${open === f.id ? "open" : ""}`} style={{ animationDelay: `${i * 0.04}s` }}>
                <button className="qa-q" aria-expanded={open === f.id} onClick={() => setOpen(open === f.id ? null : f.id)}>
                  <span className="qa-topic">{f.course_name || "General"}</span>
                  <span className="hd qa-text">{f.question}</span>
                  <span className="qa-plus" aria-hidden="true" />
                </button>
                <div className="qa-a"><p>{f.answer}</p></div>
              </div>
            ))}
            {shown.length === 0 && <p className="hub-empty">No question matches your search.</p>}
          </div>
        )}

        {!showCards && tab === "blogs" && (
          <div className="hub-grid">
            {shown.map((p, i) => (
              <Link key={p.id} to={`/blog/${p.slug}`} className="bcard pop" style={{ animationDelay: `${i * 0.05}s` }}>
                <span className="bdate">{p.course_name ? `${p.course_name} · ` : ""}{new Date(p.created_at).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}</span>
                <span className="hd btitle">{p.title}</span>
                <span className="bexcerpt">{p.excerpt}</span>
                <span className="bmore">Read article</span>
              </Link>
            ))}
            {shown.length === 0 && <p className="hub-empty">No blog matches your search.</p>}
          </div>
        )}
      </div>

      {playing && <VideoPlayer video={playing} onClose={() => setPlaying(null)} />}
    </div>
  );
}

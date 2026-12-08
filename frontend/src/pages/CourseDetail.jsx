import { Link, useParams } from "react-router-dom";
import { mediaUrl } from "../api/client.js";
import useFetch from "../hooks/useFetch.js";

function VideoItem({ video }) {
  return (
    <article className="video-item">
      <h3 className="hd">{video.title}</h3>
      {video.embed_url ? (
        <div className="video-frame">
          <iframe
            src={video.embed_url}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : video.video_file ? (
        <video className="video-file" controls src={mediaUrl(video.video_file)} />
      ) : (
        <a className="btn btn-ghost" href={video.video_url} target="_blank" rel="noreferrer">
          Open video
        </a>
      )}
    </article>
  );
}

export default function CourseDetail() {
  const { slug } = useParams();
  const { data: course, loading, error } = useFetch(`/courses/courses/slug/${slug}/`, null);

  if (loading) return <div className="wrap page-pad">Loading course...</div>;
  if (error || !course) {
    return (
      <div className="wrap page-pad">
        <h1 className="hd">Course not found</h1>
        <Link className="btn btn-primary" to="/#courses">Back to courses</Link>
      </div>
    );
  }

  return (
    <>
      <section className="course-hero">
        <div className="wrap">
          <Link to="/#courses" className="back">&larr; All courses</Link>
          <div className="eyebrow">{course.category_name}</div>
          <h1 className="hd">{course.name}</h1>
          <p className="lead">{course.overview || course.short_description}</p>
          {course.duration && <span className="pill">Duration: {course.duration}</span>}
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/#contact">Join this course</Link>
          </div>
        </div>
      </section>

      <section id="syllabus" className="section">
        <div className="wrap narrow">
          <h2 className="hd">Syllabus</h2>
          {course.modules.length === 0 && <p className="muted">The syllabus will be added soon.</p>}
          {course.modules.map((m, i) => (
            <details key={m.id} className="module" open={i === 0}>
              <summary>
                <span className="module-n">{i + 1}</span>
                {m.title}
              </summary>
              <ul>
                {m.topics_list.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </details>
          ))}
        </div>
      </section>

      <section id="videos" className="section alt">
        <div className="wrap narrow">
          <h2 className="hd">Video lessons</h2>
          {course.videos.length === 0 && <p className="muted">Videos will be added soon.</p>}
          <div className="video-list">
            {course.videos.map((v) => <VideoItem key={v.id} video={v} />)}
          </div>
        </div>
      </section>
    </>
  );
}

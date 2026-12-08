import { Link, useParams } from "react-router-dom";
import { FALLBACK_POSTS } from "../api/fallback.js";
import useFetch from "../hooks/useFetch.js";

export default function BlogPost() {
  const { slug } = useParams();
  const { data, loading, error } = useFetch(`/blog/slug/${slug}/`, null);
  const post = data || (error ? FALLBACK_POSTS.find((p) => p.slug === slug) : null);

  if (loading && !post) return <div className="wrap page-pad"><p className="muted">Loading...</p></div>;
  if (!post) {
    return (
      <div className="wrap page-pad">
        <h1 className="hd">Article not found</h1>
        <Link className="btn btn-primary" to="/#training">Back to study guide</Link>
      </div>
    );
  }

  return (
    <>
      <section className="course-hero">
        <div className="wrap">
          <Link className="back" to="/#training">Back to study guide</Link>
          <span className="hero-tag-plain">Blog</span>
          <h1 className="hd rise">{post.title}</h1>
          <p className="muted">
            {post.author} · {new Date(post.created_at).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>
      </section>
      <article className="section plain">
        <div className="wrap narrow article">
          {post.content.split(/\n\s*\n/).map((para, i) => <p key={i}>{para}</p>)}
        </div>
      </article>
    </>
  );
}

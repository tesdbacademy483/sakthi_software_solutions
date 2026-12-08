import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import BranchMap from "../components/BranchMap.jsx";
import ContactForm from "../components/ContactForm.jsx";
import ContactLinks from "../components/ContactLinks.jsx";
import CountUp from "../components/CountUp.jsx";
import StudyHub from "../components/StudyHub.jsx";
import {
  FALLBACK_BRANCHES,
  FALLBACK_CATEGORIES,
  FALLBACK_SERVICES,
  FALLBACK_TRAINING,
} from "../api/fallback.js";
import Icon from "../components/Icon.jsx";
import useFetch from "../hooks/useFetch.js";
import useReveal from "../hooks/useReveal.js";

const TECH = ["SQL", "PL/SQL", "Oracle DBA", "RAC", "PostgreSQL", "MySQL", "MongoDB", "Python", "Java", "Docker", "Kubernetes", "AWS", "DevOps"];

// Tile colours for the course groups. They repeat if the admin adds more categories.
const TILES = [
  { bg: "linear-gradient(145deg,#E0F2FE,#F0F9FF)", ink: "#0369A1", icon: "database" },
  { bg: "linear-gradient(145deg,#DCEBFF,#F2F7FF)", ink: "#2563EB", icon: "code" },
  { bg: "linear-gradient(145deg,#E4F7F6,#F0FBFB)", ink: "#0F8F8A", icon: "cloud" },
];


function SectionHead({ eyebrow, title, center }) {
  return (
    <div className={`section-head reveal ${center ? "center" : ""}`}>
      <div className="eyebrow">{eyebrow}</div>
      <h2 className="hd">{title}</h2>
    </div>
  );
}

export default function Home() {
  const categories = useFetch("/courses/categories/?with_courses=1", FALLBACK_CATEGORIES);
  const services = useFetch("/services/", FALLBACK_SERVICES);
  const training = useFetch("/training/programs/", FALLBACK_TRAINING);
  const branches = useFetch("/branches/", FALLBACK_BRANCHES);

  const [branchId, setBranchId] = useState(null);
  const [fitAll, setFitAll] = useState(true);

  const cats = categories.data;
  const courseCount = cats.reduce((n, c) => n + c.courses.length, 0);
  const branchList = useMemo(() => branches.data, [branches.data]);
  const selected = branchList.find((b) => b.id === branchId) || branchList[0];

  useEffect(() => {
    if (branchList.length && branchId === null) setBranchId(branchList[0].id);
  }, [branchList, branchId]);

  // Run the scroll animation again whenever new content arrives.
  useReveal([cats.length, services.data.length, training.data.length, branchList.length]);

  const pickBranch = (id) => {
    setBranchId(id);
    setFitAll(false);
  };

  const facts = [
    { value: courseCount || 22, label: "Courses with syllabus and videos" },
    { value: branchList.length || 2, label: "Branches to learn at" },
    { value: 100, suffix: "%", label: "Placement support and free career guidance" },
  ];

  return (
    <>
      {/* HERO */}
      <section id="top" className="hero mesh">
        <span className="blob b1" aria-hidden="true" />
        <span className="blob b2" aria-hidden="true" />
        <span className="blob b3" aria-hidden="true" />
        <div className="wrap hero-inner">
          <div className="hero-tag rise"><span className="live-dot" />Admissions open · Weekday and weekend batches</div>
          <h1 className="hd rise d1">
            Best place to learn
            <span className="rot">
              <span className="rot-in">
                <b>SQL and PL/SQL</b>
                <b>PostgreSQL DBA</b>
                <b>Docker and AWS</b>
                <b>Python and Java</b>
                <b>DevOps</b>
                <b>SQL and PL/SQL</b>
              </span>
            </span>
          </h1>
          <p className="lead rise d2">
            Database, development and cloud training with real syllabus, recorded videos and placement support.
          </p>
          <div className="hero-actions rise d3">
            <Link className="btn btn-primary" to="/#contact">Join us now</Link>
            <Link className="btn btn-ghost" to="/#courses">Explore courses</Link>
          </div>
          <div className="facts rise bob d4">
            {facts.map((f) => (
              <div key={f.label} className="fact">
                <div className="hd fact-value"><CountUp to={f.value} suffix={f.suffix} /></div>
                <div>{f.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STRIP */}
      <section className="strip" aria-label="Technologies we teach">
        <div className="marq">
          {[...TECH, ...TECH].map((t, i) => <span key={i} className="marq-chip hd">{t}</span>)}
        </div>
      </section>

      {/* COURSES (grouped by category) */}
      <section id="courses" className="section">
        <div className="wrap">
          <SectionHead center eyebrow="Courses" title="Every course has a syllabus and videos" />
          {categories.error && <p className="offline">Showing sample content. Start the backend server to load live data.</p>}
          <div className="tiles">
            {cats.map((cat, i) => {
              const tile = TILES[i % TILES.length];
              return (
                <article key={cat.id} className="tile lift reveal" style={{ background: tile.bg }}>
                  <div className="tile-head">
                    <div>
                      <h3 className="hd">{cat.name}</h3>
                      <div className="muted">{cat.courses.length} courses</div>
                    </div>
                    <span className="ico tile-icon" style={{ color: tile.ink }}><Icon name={tile.icon} size={26} /></span>
                  </div>
                  <div className="chips">
                    {cat.courses.map((c) => (
                      <Link key={c.id} className="chipc" to={`/courses/${c.slug}`}>{c.name}</Link>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES (fixed defaults, not managed in the admin panel) */}
      <section id="services" className="section services-section">
        <div className="wrap services-row">
          <div className="services-copy reveal">
            <div className="eyebrow">Our services</div>
            <h2 className="hd">What we provide</h2>
            <p>Training, guidance and support for students, working professionals and companies.</p>
            <Link className="btn btn-primary" to="/#contact">Talk to us</Link>
          </div>
          <div className="service-grid">
            {services.data.map((s) => (
              <article key={s.id} className="service-card lift reveal">
                <span className="ico service-icon"><Icon name={s.icon} size={22} /></span>
                <h3 className="hd">{s.title}</h3>
                <p>{s.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINING + STUDY GUIDE */}
      <section id="training" className="training-section">
        <div className="wrap">
          <div className="training-panel reveal">
            <div className="eyebrow eyebrow-light">Training</div>
            <h2 className="hd">Training programs</h2>
            <div className="training-list">
              {training.data.map((t) => (
                <div key={t.id} className="training-row">
                  <div className="training-main">
                    <h3 className="hd">{t.title}</h3>
                    <p>{t.description}</p>
                  </div>
                  <div className="training-tags">
                    {t.items_list.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </div>
              ))}
            </div>
            <div id="study" className="hub-card">
              <div className="hub-title">
                <div>
                  <div className="eyebrow">Study guide</div>
                  <h3 className="hd">Video tutorials, questions and answers, blogs</h3>
                </div>
              </div>
              <StudyHub />
            </div>
          </div>
        </div>
      </section>

      {/* LOCATIONS */}
      <section id="locations" className="locations">
        <div className="wrap">
          <SectionHead center eyebrow="Locations" title="Two branches, one team" />
          <div className="loc-wrap reveal">
            <div className="loc-card">
              <div className="seg-row">
                {branchList.map((b) => (
                  <button
                    key={b.id}
                    className={`seg ${selected?.id === b.id && !fitAll ? "on" : ""}`}
                    onClick={() => pickBranch(b.id)}
                  >
                    {b.name}
                  </button>
                ))}
              </div>
              {selected && (
                <>
                  <div className="hd loc-name">{fitAll ? "Chennai and Thanjavur" : `${selected.name} branch`}</div>
                  <div className="muted">{fitAll ? "Tap a branch to see its address." : selected.address}</div>
                  {!fitAll && selected.phone && <div className="muted">Phone: {selected.phone}</div>}
                  <div className="loc-actions">
                    <a
                      className="btn btn-primary"
                      target="_blank"
                      rel="noreferrer"
                      href={`https://www.google.com/maps/search/?api=1&query=${selected.latitude},${selected.longitude}`}
                    >
                      Get directions
                    </a>
                    {!fitAll && <button className="btn btn-ghost" onClick={() => setFitAll(true)}>Show all pins</button>}
                  </div>
                </>
              )}
            </div>
            <div className="loc-map">
              <BranchMap branches={branchList} selectedId={selected?.id} fitAll={fitAll} onSelect={pickBranch} />
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-section">
        <div className="wrap">
          <div className="contact-box reveal">
            <div className="contact-copy">
              <div className="eyebrow eyebrow-light">Contact us</div>
              <h2 className="hd">Join Sakthi Software Solutions</h2>
              <p>Tell us which course you want. We call you back with batch timings, fees and the syllabus.</p>
              <ContactLinks light />
            </div>
            <div className="contact-card">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

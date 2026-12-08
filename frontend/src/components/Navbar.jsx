import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const LINKS = [
  ["Home", "/"],
  ["Courses", "/#courses"],
  ["Services", "/#services"],
  ["Training", "/#training"],
  ["Study guide", "/#study"],
  ["Locations", "/#locations"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="nav">
      <div className="wrap nav-row">
        <Link to="/" className="nav-logo" aria-label="Sakthi Software Solutions home" onClick={close}>
          <img src={logo} alt="Sakthi Software Solutions logo" />
        </Link>
        <button
          className="nav-toggle"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={`nav-links ${open ? "open" : ""}`}>
          {LINKS.map(([label, to]) => (
            <Link key={label} to={to} className="navlink" onClick={close}>
              {label}
            </Link>
          ))}
          <Link to="/#contact" className="btn btn-primary nav-cta" onClick={close}>
            Join now
          </Link>
        </nav>
      </div>
    </header>
  );
}

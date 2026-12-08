import logo from "../assets/logo.png";
import ContactLinks from "./ContactLinks.jsx";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <span className="footer-logo">
          <img src={logo} alt="Sakthi Software Solutions logo" />
        </span>
        <ContactLinks />
        <span>Copyright {new Date().getFullYear()} Sakthi Software Solutions</span>
      </div>
    </footer>
  );
}

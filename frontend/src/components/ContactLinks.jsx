import { EMAIL, EMAIL_LINK, PHONE } from "../api/fallback.js";
import Icon from "./Icon.jsx";

// Phone and email as tap-to-open links. The email lifts and changes colour on hover.
export default function ContactLinks({ light }) {
  return (
    <div className={`clinks ${light ? "light" : ""}`}>
      <a className="clink" href={`tel:${PHONE}`}>
        <span className="clink-ico"><Icon name="phone" size={20} /></span>
        <span><small>Call us</small><b>{PHONE}</b></span>
      </a>
      <a className="clink mail-link" href={EMAIL_LINK} target="_blank" rel="noreferrer">
        <span className="clink-ico"><Icon name="mail" size={20} /></span>
        <span><small>Email us</small><b>{EMAIL}</b></span>
      </a>
    </div>
  );
}

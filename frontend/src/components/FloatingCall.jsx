import { PHONE } from "../api/fallback.js";
import Icon from "./Icon.jsx";

// Round call button fixed to the corner of every public page.
export default function FloatingCall() {
  return (
    <a className="fab" href={`tel:${PHONE}`} aria-label={`Call ${PHONE}`}>
      <span className="fab-ring" />
      <Icon name="phone" size={26} />
    </a>
  );
}

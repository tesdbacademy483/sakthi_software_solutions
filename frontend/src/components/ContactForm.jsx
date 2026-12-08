import { useState } from "react";
import api, { errorText } from "../api/client.js";

const EMPTY = { name: "", phone: "", course_interest: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [busy, setBusy] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setStatus({ type: "", text: "" });
    try {
      await api.post("/enquiries/", form);
      setForm(EMPTY);
      setStatus({ type: "ok", text: "Thank you. We will call you back soon." });
    } catch (err) {
      setStatus({ type: "error", text: errorText(err) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={submit}>
      <label htmlFor="c-name">Your name</label>
      <input id="c-name" name="name" value={form.name} onChange={change} placeholder="Full name" required />
      <label htmlFor="c-phone">Phone number</label>
      <input id="c-phone" name="phone" value={form.phone} onChange={change} placeholder="Mobile number" required />
      <label htmlFor="c-course">Course you want</label>
      <input
        id="c-course"
        name="course_interest"
        value={form.course_interest}
        onChange={change}
        placeholder="For example PostgreSQL DBA"
      />
      <label htmlFor="c-msg">Message (optional)</label>
      <textarea id="c-msg" name="message" value={form.message} onChange={change} rows={3} />
      <button className="btn btn-primary" type="submit" disabled={busy}>
        {busy ? "Sending..." : "Send message"}
      </button>
      {status.text && (
        <p className={status.type === "ok" ? "form-ok" : "form-error"} role="status">
          {status.text}
        </p>
      )}
    </form>
  );
}

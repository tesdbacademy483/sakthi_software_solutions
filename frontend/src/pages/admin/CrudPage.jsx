import { useEffect, useMemo, useState } from "react";
import Icon from "../../components/Icon.jsx";
import api, { errorText } from "../../api/client.js";
import useFetch from "../../hooks/useFetch.js";

/*
  One reusable admin page: a form on the left, a table on the right.

  config = {
    title, hint,
    endpoint,                      e.g. "/courses/courses/"
    multipart,                     true when a file is uploaded
    fields: [{ name, label, type, options, optionsFrom, help, required }],
    columns: [{ key, label, render? }],
  }
  field.type: text | textarea | number | checkbox | select | file | color
  field.optionsFrom: { endpoint, label, value }   loads select options from the API
*/

function SelectField({ field, value, onChange }) {
  const remote = useFetch(field.optionsFrom ? field.optionsFrom.endpoint : "/courses/categories/", []);
  const options = field.optionsFrom
    ? remote.data.map((item) => ({ value: item[field.optionsFrom.value || "id"], label: item[field.optionsFrom.label || "name"] }))
    : field.options || [];
  return (
    <select id={`f-${field.name}`} value={value ?? ""} onChange={(e) => onChange(e.target.value)} required={field.required}>
      <option value="">{field.required ? "Choose..." : "None (general)"}</option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}

function blankFrom(fields) {
  const blank = {};
  fields.forEach((f) => {
    blank[f.name] = f.type === "checkbox" ? true : f.default ?? "";
  });
  return blank;
}

export default function CrudPage({ config }) {
  const { title, hint, endpoint, fields, columns, multipart } = config;
  const list = useFetch(endpoint, []);
  const allRows = Array.isArray(list.data) ? list.data : list.data.results || [];
  const [search, setSearch] = useState("");

  // Search looks at every plain value in the row and at what each column shows.
  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return allRows;
    return allRows.filter((row) => {
      const plain = Object.values(row).filter((v) => v !== null && typeof v !== "object");
      const shown = columns.map((c) => {
        const r = c.render ? c.render(row) : null;
        return typeof r === "string" || typeof r === "number" ? r : "";
      });
      return [...plain, ...shown].join(" ").toLowerCase().includes(q);
    });
  }, [allRows, columns, search]);

  const [form, setForm] = useState(() => blankFrom(fields));
  const [editId, setEditId] = useState(null);
  const [notice, setNotice] = useState({ type: "", text: "" });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setForm(blankFrom(fields));
    setEditId(null);
    setNotice({ type: "", text: "" });
    setSearch("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endpoint]);

  const set = (name, value) => setForm((f) => ({ ...f, [name]: value }));

  const startEdit = (row) => {
    const next = blankFrom(fields);
    fields.forEach((f) => {
      if (f.type === "file") return;
      next[f.name] = row[f.name] ?? next[f.name];
    });
    setForm(next);
    setEditId(row.id);
    setNotice({ type: "", text: "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const reset = () => {
    setForm(blankFrom(fields));
    setEditId(null);
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setNotice({ type: "", text: "" });
    try {
      let body = form;
      if (multipart) {
        body = new FormData();
        fields.forEach((f) => {
          const v = form[f.name];
          if (f.type === "file") {
            if (v instanceof File) body.append(f.name, v);
          } else if (v !== "" && v !== null && v !== undefined) {
            body.append(f.name, v);
          }
        });
      }
      if (editId) await api.patch(`${endpoint}${editId}/`, body);
      else await api.post(endpoint, body);
      setNotice({ type: "ok", text: editId ? "Saved." : "Added." });
      reset();
      list.reload();
    } catch (err) {
      setNotice({ type: "error", text: errorText(err) });
    } finally {
      setBusy(false);
    }
  };

  const remove = async (row) => {
    if (!window.confirm("Delete this item? This cannot be undone.")) return;
    try {
      await api.delete(`${endpoint}${row.id}/`);
      if (editId === row.id) reset();
      list.reload();
    } catch (err) {
      setNotice({ type: "error", text: errorText(err) });
    }
  };

  return (
    <>
      <div className="admin-head">
        <div>
          <h1 className="hd">{title}</h1>
          {hint && <p className="muted">{hint}</p>}
        </div>
      </div>

      <div className="crud">
        <form className="panel crud-form" onSubmit={submit}>
          <h2 className="hd">{editId ? "Edit item" : "Add new"}</h2>
          {fields.map((f) => (
            <div key={f.name} className={f.type === "checkbox" ? "field check" : "field"}>
              {f.type === "checkbox" ? (
                <>
                  <input id={`f-${f.name}`} type="checkbox" checked={Boolean(form[f.name])} onChange={(e) => set(f.name, e.target.checked)} />
                  <label htmlFor={`f-${f.name}`}>{f.label}</label>
                </>
              ) : (
                <>
                  <label htmlFor={`f-${f.name}`}>{f.label}</label>
                  {f.type === "textarea" ? (
                    <textarea id={`f-${f.name}`} rows={4} value={form[f.name]} onChange={(e) => set(f.name, e.target.value)} required={f.required} />
                  ) : f.type === "select" ? (
                    <SelectField field={f} value={form[f.name]} onChange={(v) => set(f.name, v)} />
                  ) : f.type === "file" ? (
                    <input id={`f-${f.name}`} type="file" accept={f.accept} onChange={(e) => set(f.name, e.target.files[0] || "")} />
                  ) : (
                    <input
                      id={`f-${f.name}`}
                      type={f.type || "text"}
                      step={f.type === "number" ? "any" : undefined}
                      value={form[f.name]}
                      onChange={(e) => set(f.name, e.target.value)}
                      required={f.required}
                    />
                  )}
                  {f.help && <small className="muted">{f.help}</small>}
                </>
              )}
            </div>
          ))}
          <div className="form-actions">
            <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? "Saving..." : editId ? "Save changes" : "Add"}</button>
            {editId && <button className="btn btn-ghost" type="button" onClick={reset}>Cancel</button>}
          </div>
          {notice.text && <p className={notice.type === "ok" ? "form-ok" : "form-error"} role="status">{notice.text}</p>}
        </form>

        <section className="panel crud-table">
          <div className="panel-head">
            <h2 className="hd">All items ({search ? `${rows.length} of ${allRows.length}` : allRows.length})</h2>
          </div>
          <label className="search-box">
            <Icon name="search" size={20} />
            <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={`Search ${title.toLowerCase()}`} aria-label={`Search ${title}`} />
          </label>
          {list.error && <p className="form-error">{list.error}</p>}
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  {columns.map((c) => <th key={c.key}>{c.label}</th>)}
                  <th />
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id}>
                    {columns.map((c) => (
                      <td key={c.key}>{c.render ? c.render(row) : String(row[c.key] ?? "")}</td>
                    ))}
                    <td className="row-actions">
                      <button className="mini" onClick={() => startEdit(row)}>Edit</button>
                      <button className="mini danger" onClick={() => remove(row)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {!list.loading && rows.length === 0 && (
                  <tr><td colSpan={columns.length + 1} className="muted">{search ? "No item matches your search." : "Nothing here yet. Use the form to add the first one."}</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}

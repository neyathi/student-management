import { useState } from "react";

const EMPTY = { name: "", regNo: "", department: "", year: "", email: "", phone: "" };
const DEPARTMENTS = ["CSE", "IT", "ECE", "EEE", "Mechanical", "Civil", "BCA", "B.Com", "Other"];

export default function StudentForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(editing ?? EMPTY);
  const [error, setError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function submit(e) {
    e.preventDefault();
    const clean = { ...form, name: form.name.trim(), regNo: form.regNo.trim(), email: form.email.trim() };
    if (!clean.name || !clean.regNo) return setError("Enter a name and register number.");
    if (!/^\d{10}$/.test(clean.phone)) return setError("Phone number must be 10 digits.");
    const problem = onSave(clean);
    setError(problem);
    if (!problem) setForm(EMPTY);
  }

  const input = (label, name, type = "text") => (
    <label>
      {label}
      <input name={name} type={type} value={form[name]} onChange={change} required />
    </label>
  );

  const select = (label, name, options) => (
    <label>
      {label}
      <select name={name} value={form[name]} onChange={change} required>
        <option value="">Select</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );

  return (
    <form className="panel" onSubmit={submit}>
      <h2>{editing ? "Edit student" : "New student"}</h2>
      {input("Name", "name")}
      {input("Register number", "regNo")}
      {select("Department", "department", DEPARTMENTS)}
      {select("Year", "year", ["1st", "2nd", "3rd", "4th"])}
      {input("Email", "email", "email")}
      {input("Phone", "phone", "tel")}
      {error && <p className="error" role="alert">{error}</p>}
      <div className="actions">
        <button className="primary">{editing ? "Save changes" : "Register"}</button>
        {editing && <button type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}

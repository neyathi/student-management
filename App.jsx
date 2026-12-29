import { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";

const KEY = "students";

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [students, setStudents] = useState(load);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(students));
    } catch {
      setMessage("Could not save in this browser.");
    }
  }, [students]);

  function saveStudent(student) {
    const duplicate = students.some(
      (s) => s.id !== student.id && s.regNo.toLowerCase() === student.regNo.toLowerCase()
    );
    if (duplicate) return "This register number already exists.";

    if (student.id) {
      setStudents(students.map((s) => (s.id === student.id ? student : s)));
      setMessage("Student updated.");
    } else {
      setStudents([...students, { ...student, id: Date.now().toString() }]);
      setMessage("Student registered.");
    }
    setEditing(null);
    return "";
  }

  function deleteStudent(student) {
    if (!window.confirm(`Delete ${student.name}?`)) return;
    setStudents(students.filter((s) => s.id !== student.id));
    if (editing?.id === student.id) setEditing(null);
    setMessage("Student deleted.");
  }

  const q = search.trim().toLowerCase();
  const visible = students.filter((s) =>
    [s.name, s.regNo, s.department, s.email, s.phone].some((v) => v.toLowerCase().includes(q))
  );

  return (
    <div className="page">
      <header>
        <h1>Student Registration</h1>
        <p>{students.length} student{students.length === 1 ? "" : "s"} registered</p>
      </header>
      <p className="message" role="status">{message}</p>
      <main>
        <StudentForm
          key={editing?.id ?? "new"}
          editing={editing}
          onSave={saveStudent}
          onCancel={() => setEditing(null)}
        />
        <StudentList
          students={visible}
          total={students.length}
          search={search}
          onSearch={setSearch}
          onEdit={(s) => {
            setEditing(s);
            setMessage("");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          onDelete={deleteStudent}
        />
      </main>
    </div>
  );
}

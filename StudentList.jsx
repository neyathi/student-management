export default function StudentList({ students, total, search, onSearch, onEdit, onDelete }) {
  return (
    <section className="panel">
      <h2>Student details</h2>
      <input
        type="search"
        aria-label="Search students"
        placeholder="Search by name, register no, department..."
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />
      {students.length === 0 ? (
        <p className="empty">
          {total === 0 ? "No students yet. Register one using the form." : "No student matches your search."}
        </p>
      ) : (
        <ul>
          {students.map((s) => (
            <li key={s.id}>
              <div>
                <strong>{s.name}</strong>
                <span>{s.regNo}, {s.department}, {s.year} year</span>
                <span>{s.email}, {s.phone}</span>
              </div>
              <div className="actions">
                <button onClick={() => onEdit(s)}>Edit</button>
                <button className="danger" onClick={() => onDelete(s)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

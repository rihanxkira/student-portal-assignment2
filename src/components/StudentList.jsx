import StudentCard from "./StudentCard.jsx";

function StudentList({ students, sortOrder, onSortOrderChange }) {
  return (
    <section className="directory" aria-label="Student directory">
      <div className="directory-toolbar">
        <p className="results-count">
          Showing <strong>{students.length}</strong> students
        </p>
        <label className="sort-control">
          <span>Sort by CGPA</span>
          <select
            value={sortOrder}
            onChange={(event) => onSortOrderChange(event.target.value)}
            aria-label="Sort students by CGPA"
          >
            <option value="high-to-low">Highest first</option>
            <option value="low-to-high">Lowest first</option>
          </select>
        </label>
      </div>
      <div className="student-grid">
        {students.map((student) => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>
    </section>
  );
}

export default StudentList;

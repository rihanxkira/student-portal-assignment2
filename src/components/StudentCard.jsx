function StudentCard({ student }) {
  return (
    <article className="student-card">
      <div className="card-top">
        <img className="student-photo" src={student.photo} alt={student.name} />
        <span className="semester-badge">Semester {student.semester}</span>
      </div>
      <div className="student-details">
        <h3>{student.name}</h3>
        <p className="roll-number">Roll No. {student.rollNumber}</p>
        <div className="department">
          <span className="detail-label">Department</span>
          <span className="detail-value">{student.department}</span>
        </div>
        <div className="card-divider" />
        <div className="cgpa-row">
          <span className="detail-label">Current CGPA</span>
          <span className="cgpa-value">{student.cgpa.toFixed(1)}<small> / 10</small></span>
        </div>
        <div className="cgpa-track" aria-label={`CGPA ${student.cgpa} out of 10`}>
          <span style={{ width: `${student.cgpa * 10}%` }} />
        </div>
      </div>
    </article>
  );
}

export default StudentCard;

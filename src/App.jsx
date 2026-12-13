import { useMemo, useState } from "react";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import StudentList from "./components/StudentList.jsx";

const students = [
  {
    id: "STU-2024-001",
    name: "Aarav Sharma",
    rollNumber: "CS2024001",
    department: "Computer Science",
    semester: 5,
    cgpa: 9.2,
    photo: "https://i.pravatar.cc/240?img=12",
  },
  {
    id: "STU-2024-002",
    name: "Maya Patel",
    rollNumber: "EC2024002",
    department: "Electronics",
    semester: 3,
    cgpa: 8.7,
    photo: "https://i.pravatar.cc/240?img=47",
  },
  {
    id: "STU-2024-003",
    name: "Ishaan Mehta",
    rollNumber: "ME2024003",
    department: "Mechanical",
    semester: 7,
    cgpa: 7.9,
    photo: "https://i.pravatar.cc/240?img=14",
  },
  {
    id: "STU-2024-004",
    name: "Ananya Iyer",
    rollNumber: "CS2024004",
    department: "Computer Science",
    semester: 5,
    cgpa: 9.6,
    photo: "https://i.pravatar.cc/240?img=44",
  },
  {
    id: "STU-2024-005",
    name: "Kabir Singh",
    rollNumber: "CE2024005",
    department: "Civil Engineering",
    semester: 1,
    cgpa: 8.3,
    photo: "https://i.pravatar.cc/240?img=60",
  },
  {
    id: "STU-2024-006",
    name: "Zoya Khan",
    rollNumber: "IT2024006",
    department: "Information Technology",
    semester: 3,
    cgpa: 9.0,
    photo: "https://i.pravatar.cc/240?img=49",
  },
];

function App() {
  const [sortOrder, setSortOrder] = useState("high-to-low");

  const sortedStudents = useMemo(
    () =>
      [...students].sort((a, b) =>
        sortOrder === "high-to-low" ? b.cgpa - a.cgpa : a.cgpa - b.cgpa,
      ),
    [sortOrder],
  );

  return (
    <div className="app-shell">
      <Header studentCount={students.length} />
      <main className="main-content">
        <section className="intro" aria-labelledby="directory-title">
          <div>
            <p className="eyebrow">ACADEMIC DIRECTORY</p>
            <h2 id="directory-title">Student information</h2>
            <p className="intro-copy">
              Browse student profiles and their current academic performance.
            </p>
          </div>
          <div className="summary" aria-label={`${students.length} students`}>
            <span className="summary-number">{students.length}</span>
            <span className="summary-label">Students</span>
          </div>
        </section>
        <StudentList
          students={sortedStudents}
          sortOrder={sortOrder}
          onSortOrderChange={setSortOrder}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;

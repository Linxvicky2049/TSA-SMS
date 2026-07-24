import { useMemo, useState } from "react";
import {
  LayoutDashboard,
  Users,
  Database,
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import "./App.css";

const initialStudents = [
  {
    studentId: 1,
    fullName: "Victor Okafor",
    age: 25,
    level: "400",
    score: 85,
    email: "victor@example.com",
  },
  {
    studentId: 2,
    fullName: "Amaka Johnson",
    age: 22,
    level: "300",
    score: 92,
    email: "amaka@example.com",
  },
  {
    studentId: 3,
    fullName: "Daniel Williams",
    age: 24,
    level: "400",
    score: 78,
    email: "daniel@example.com",
  },
  {
    studentId: 4,
    fullName: "Sarah Brown",
    age: 21,
    level: "200",
    score: 88,
    email: "sarah@example.com",
  },
  {
    studentId: 5,
    fullName: "Michael James",
    age: 23,
    level: "300",
    score: 74,
    email: "michael@example.com",
  },
];

const collections = [
  "All Students",
  "Backend",
  "Frontend",
  "AI",
  "Content",
  "Design",
  "DevOps",
];

const emptyForm = {
  fullName: "",
  email: "",
  age: "",
  level: "",
  score: "",
};

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [activeCollection, setActiveCollection] =
    useState("All Students");

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("studentId");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const filteredStudents = useMemo(() => {
    const result = students.filter((student) => {
      const searchValue = search.toLowerCase();

      return (
        student.fullName.toLowerCase().includes(searchValue) ||
        student.email.toLowerCase().includes(searchValue) ||
        String(student.studentId).includes(searchValue)
      );
    });

    return [...result].sort((a, b) => {
      if (sortBy === "score") {
        return b.score - a.score;
      }

      if (sortBy === "name") {
        return a.fullName.localeCompare(b.fullName);
      }

      return a.studentId - b.studentId;
    });
  }, [students, search, sortBy]);

  function openAddModal() {
    setEditingStudent(null);
    setFormData(emptyForm);
    setIsModalOpen(true);
  }

  function openEditModal(student) {
    setEditingStudent(student);

    setFormData({
      fullName: student.fullName,
      email: student.email,
      age: student.age,
      level: student.level,
      score: student.score,
    });

    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setEditingStudent(null);
    setFormData(emptyForm);
  }

  function handleInputChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !formData.fullName ||
      !formData.email ||
      !formData.age ||
      !formData.level ||
      !formData.score
    ) {
      alert("Please complete all fields.");
      return;
    }

    if (editingStudent) {
      setStudents((previousStudents) =>
        previousStudents.map((student) =>
          student.studentId === editingStudent.studentId
            ? {
                ...student,
                ...formData,
                age: Number(formData.age),
                score: Number(formData.score),
              }
            : student
        )
      );
    } else {
      const newStudent = {
        studentId:
          Math.max(
            ...students.map((student) => student.studentId),
            0
          ) + 1,
        ...formData,
        age: Number(formData.age),
        score: Number(formData.score),
      };

      setStudents((previousStudents) => [
        ...previousStudents,
        newStudent,
      ]);
    }

    closeModal();
  }

  function deleteStudent(studentId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    setStudents((previousStudents) =>
      previousStudents.filter(
        (student) => student.studentId !== studentId
      )
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">TS</div>

          <div>
            <h1>TS Academy</h1>
            <span>Student Management</span>
          </div>
        </div>

        <nav className="navigation">
          <a className="nav-item active" href="#">
            <LayoutDashboard size={19} />
            Dashboard
          </a>

          <a className="nav-item" href="#">
            <Users size={19} />
            Students
          </a>

          <a className="nav-item" href="#">
            <Database size={19} />
            Collections
          </a>
        </nav>

        <div className="sidebar-footer">
          <span>MongoDB Database</span>
          <strong>Ts-Academy</strong>

          <div className="connection-status">
            <span></span>
            Connected
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">ACADEMIC DATABASE</p>
            <h2>Student Dashboard</h2>
          </div>

          <button
            className="add-button"
            onClick={openAddModal}
          >
            <Plus size={18} />
            Add Student
          </button>
        </header>

        <section className="stats-grid">
          <div className="stat-card">
            <span>Total Students</span>
            <strong>{students.length}</strong>
            <small>Currently displayed</small>
          </div>

          <div className="stat-card">
            <span>Collections</span>
            <strong>6</strong>
            <small>Academic departments</small>
          </div>

          <div className="stat-card">
            <span>Average Score</span>
            <strong>
              {students.length
                ? Math.round(
                    students.reduce(
                      (total, student) =>
                        total + student.score,
                      0
                    ) / students.length
                  )
                : 0}
              %
            </strong>
            <small>Current average</small>
          </div>

          <div className="stat-card">
            <span>Database Status</span>
            <strong className="online">Online</strong>
            <small>Frontend mode</small>
          </div>
        </section>

        <section className="content-card">
          <div className="section-header">
            <div>
              <h3>Students</h3>
              <p>
                Browse and manage students in Ts-Academy.
              </p>
            </div>

            <div className="collection-select">
              <Database size={16} />

              <select
                value={activeCollection}
                onChange={(event) =>
                  setActiveCollection(event.target.value)
                }
              >
                {collections.map((collection) => (
                  <option
                    key={collection}
                    value={collection}
                  >
                    {collection}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="toolbar">
            <div className="search-box">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search by name, email or student ID..."
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
              />
            </div>

            <select
              className="sort-select"
              value={sortBy}
              onChange={(event) =>
                setSortBy(event.target.value)
              }
            >
              <option value="studentId">
                Sort by ID
              </option>

              <option value="name">
                Sort by Name
              </option>

              <option value="score">
                Sort by Score
              </option>
            </select>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Age</th>
                  <th>Level</th>
                  <th>Score</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.studentId}>
                    <td className="student-id">
                      #{student.studentId}
                    </td>

                    <td>
                      <strong>
                        {student.fullName}
                      </strong>
                    </td>

                    <td>{student.email}</td>

                    <td>{student.age}</td>

                    <td>
                      <span className="level-badge">
                        {student.level}
                      </span>
                    </td>

                    <td>
                      <strong>
                        {student.score}%
                      </strong>
                    </td>

                    <td>
                      <div className="actions">
                        <button
                          className="icon-button"
                          onClick={() =>
                            openEditModal(student)
                          }
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          className="icon-button delete"
                          onClick={() =>
                            deleteStudent(
                              student.studentId
                            )
                          }
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredStudents.length === 0 && (
            <div className="empty-state">
              No students found.
            </div>
          )}
        </section>
      </main>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <div>
                <h3>
                  {editingStudent
                    ? "Edit Student"
                    : "Add Student"}
                </h3>

                <p>
                  Enter the student's information below.
                </p>
              </div>

              <button
                className="close-button"
                onClick={closeModal}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>
                Full Name
                <input
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Enter full name"
                />
              </label>

              <label>
                Email
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="student@example.com"
                />
              </label>

              <div className="form-row">
                <label>
                  Age
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                  />
                </label>

                <label>
                  Level
                  <input
                    name="level"
                    value={formData.level}
                    onChange={handleInputChange}
                    placeholder="e.g. 400"
                  />
                </label>
              </div>

              <label>
                Score
                <input
                  type="number"
                  name="score"
                  value={formData.score}
                  onChange={handleInputChange}
                  min="0"
                  max="100"
                />
              </label>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-button"
                >
                  {editingStudent
                    ? "Save Changes"
                    : "Add Student"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
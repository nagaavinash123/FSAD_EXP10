import React, { useState } from "react";
import "./StudentManager.css";

function StudentManager() {
  const initialStudents = [
    { id: 2400032921, name: "avinash", course: "CSE" },
    { id: 2400032950, name: "tejkiran", course: "AI&DS" },
    { id: 2400032951, name: "charan", course: "IT" },
    { id: 2400031003, name: "Priya", course: "CS" },
    { id: 2400031004, name: "Kiran", course: "CSE" },
  ];

  const [students, setStudents] = useState(initialStudents);
  const [newStudent, setNewStudent] = useState({ id: "", name: "", course: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewStudent((prev) => ({ ...prev, [name]: value }));
  };

  const addStudent = () => {
    if (!newStudent.id || !newStudent.name || !newStudent.course) return;
    const nextId = Number(newStudent.id);
    if (students.some((s) => Number(s.id) === nextId)) return;

    setStudents((prev) => [...prev, { ...newStudent, id: nextId }] );
    setNewStudent({ id: "", name: "", course: "" });
  };

  const deleteStudent = (id) => {
    setStudents((prev) => prev.filter((student) => student.id !== id));
  };

  return (
    <div className="student-manager">
      <h2>Student Manager</h2>

      <div className="form-row">
        <input
          type="number"
          name="id"
          value={newStudent.id}
          onChange={handleChange}
          placeholder="Student ID"
        />
        <input
          type="text"
          name="name"
          value={newStudent.name}
          onChange={handleChange}
          placeholder="Name"
        />
        <input
          type="text"
          name="course"
          value={newStudent.course}
          onChange={handleChange}
          placeholder="Course"
        />
        <button onClick={addStudent}>Add Student</button>
      </div>

      {students.length === 0 ? (
        <p>No students available.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.course}</td>
                <td>
                  <button onClick={() => deleteStudent(student.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentManager;

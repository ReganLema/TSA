import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/students";

interface Student {
  id: number;
  name: string;
  email: string;
}

export default function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const fetchStudents = async () => {
    const res = await axios.get<Student[]>(API);
    setStudents(res.data);
  };

  const addStudent = async () => {
    if (!name || !email) return alert("Fill all fields");

    await axios.post(API, { name, email });
    setName("");
    setEmail("");
    fetchStudents();
  };

  const deleteStudent = async (id: number) => {
    await axios.delete(`${API}/${id}`);
    fetchStudents();
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Student Management System</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={addStudent}>Add Student</button>

      <ul>
        {students.map((s) => (
          <li key={s.id}>
            {s.name} - {s.email}
            <button onClick={() => deleteStudent(s.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

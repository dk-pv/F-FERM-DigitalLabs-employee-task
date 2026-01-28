import { useEffect, useState } from "react";
import api from "../api/api";

function Departments() {
  const [departments, setDepartments] = useState([]);
  const [dept, setDept] = useState({
    dept_name: "",
    description: "",
  });

  const fetchDepartments = async () => {
    const res = await api.get("/departments");
    setDepartments(res.data);
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const addDepartment = async () => {
    await api.post("/add-department", dept);
    setDept({ dept_name: "", description: "" });
    fetchDepartments();
  };

  const deleteDepartment = async (id) => {
    await api.delete(`/delete-department/${id}`);
    fetchDepartments();
  };

  return (
    <div>
      <h3>Departments</h3>

      <input
        placeholder="Department Name"
        value={dept.dept_name}
        onChange={(e) => setDept({ ...dept, dept_name: e.target.value })}
      />

      <input
        placeholder="Description"
        value={dept.description}
        onChange={(e) => setDept({ ...dept, description: e.target.value })}
      />

      <button onClick={addDepartment}>Add</button>

      <ul>
        {departments.map((d) => (
          <li key={d._id}>
            <div>
              <strong>{d.dept_name}</strong>
            </div>
            <div>{d.description}</div>
            <button onClick={() => deleteDepartment(d._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Departments;

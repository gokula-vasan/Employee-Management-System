import React, { useEffect, useState } from "react";
import api from "../api";
import EmployeeCard from "../components/EmployeeCard";


export default function EmployeesPage() {
  const [emps, setEmps] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => { api.fetchEmployees().then(setEmps).catch(()=>{}); }, []);

  const filtered = emps.filter(e => (e.name || "").toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 >Employees</h4>
        <div className="d-flex gap-2">
          <input value={search} onChange={e=>setSearch(e.target.value)} className="form-control form-control-sm" placeholder="Search name..." />
          <button className="btn btn-primary btn-sm">Add</button>
        </div>
      </div>

      <div className="row g-3">
        {filtered.length === 0 ? <div className="text-muted">No employees</div> : filtered.map(e => (
          <div key={e._id} className="col-sm-6 col-md-4"><EmployeeCard employee={e} /></div>
        ))}
      </div>
    </div>
  );
}

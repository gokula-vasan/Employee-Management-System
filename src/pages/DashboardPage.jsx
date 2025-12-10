import React, { useEffect, useState } from "react";
import api from "../api";
import SummaryCard from "../components/SummaryCard";
import EmployeeCard from "../components/EmployeeCard";


export default function DashboardPage() {
  const [stats, setStats] = useState({ totalEmployees: 0, presentToday: 0, pendingLeaves: 0 });
  const [emps, setEmps] = useState([]);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    api.getDashboard().then(setStats).catch(()=>{});
    api.fetchEmployees().then(setEmps).catch(()=>{});
  }, []);

  function change(e) {
    setStats(s => ({ ...s, [e.target.name]: e.target.value }));
  }

  async function save(e) {
    e?.preventDefault();
    setSaving(true);
    const res = await api.saveDashboard({
      totalEmployees: Number(stats.totalEmployees),
      presentToday: Number(stats.presentToday),
      pendingLeaves: Number(stats.pendingLeaves)
    });
    setStats(res);
    setSaving(false);
    setMsg("Saved");
    setTimeout(()=>setMsg(""),2000);
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Dashboard</h4>
        <img src="https://images.unsplash.com/photo-1520975913773-6d8f1f0b4b33?auto=format&fit=crop&w=120&q=60" alt="office" className="rounded" style={{ height:56, width:56, objectFit:'cover' }} />
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-4"><SummaryCard title="Total Employees" value={stats.totalEmployees} /></div>
        <div className="col-md-4"><SummaryCard title="Present Today" value={stats.presentToday} /></div>
        <div className="col-md-4"><SummaryCard title="Pending Leaves" value={stats.pendingLeaves} /></div>
      </div>
      
      <form className="mb-4 d-flex gap-2 align-items-end" onSubmit={save}>
        <div>
          <label className="form-label small">Total Employees</label>
          <input name="totalEmployees" value={stats.totalEmployees} onChange={change} className="form-control" />
        </div>
        <div>
          <label className="form-label small">Present Today</label>
          <input name="presentToday" value={stats.presentToday} onChange={change} className="form-control" />
        </div>
        <div>
          <label className="form-label small">Pending Leaves</label>
          <input name="pendingLeaves" value={stats.pendingLeaves} onChange={change} className="form-control" />
        </div>
        
        <div>
          <button className="btn btn-success" disabled={saving}>{saving ? "Saving..." : "Save"}</button>
        </div>
        <div className="small text-success">{msg}</div>
      </form>

      <h5 className="mb-3">Employees (sample)</h5>
      <div className="row g-3">
        {emps.slice(0,6).map(e => (
          <div key={e._id} className="col-sm-6 col-md-4"><EmployeeCard employee={e} /></div>
        ))}
      </div>
    </div>
  );
}

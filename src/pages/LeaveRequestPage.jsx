import React, { useEffect, useState } from "react";
import api from "../api";


export default function LeaveRequestPage() {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [type, setType] = useState("casual");
  const [leaves, setLeaves] = useState([]);
  const [msg, setMsg] = useState("");

  async function load() { const d = await api.fetchLeaves(); setLeaves(d || []); }

  useEffect(()=>{ load(); }, []);

  async function apply() {
    await api.applyLeave({ startDate: start, endDate: end, type, reason: "N/A" }).catch(()=>null);
    setMsg("Applied");
    setStart(""); setEnd("");
    load();
    setTimeout(()=>setMsg(""),2000);
  }

  return (
    <div>
      <h4 className="mb-3">Apply Leave</h4>

      <div className="page-card mb-4">
        <div className="row g-3 align-items-end">
          <div className="col-auto">
            <label className="form-label small">Start</label>
            <input type="date" className="form-control" value={start} onChange={e=>setStart(e.target.value)} />
          </div>
          <div className="col-auto">
            <label className="form-label small">End</label>
            <input type="date" className="form-control" value={end} onChange={e=>setEnd(e.target.value)} />
          </div>
          <div className="col-auto">
            <label className="form-label small">Type</label>
            <select className="form-select" value={type} onChange={e=>setType(e.target.value)}>
              <option value="casual">Casual</option>
              <option value="sick">Sick</option>
              <option value="earned">Earned</option>
            </select>
          </div>
          <div className="col-auto">
            <button className="btn btn-primary" onClick={apply}>Apply</button>
          </div>
          <div className="col-auto"><div className="text-success small">{msg}</div></div>
        </div>
      </div>

      <h5 className="mb-2">My Leaves</h5>
      <div className="list-group">
        {leaves.length === 0 ? <div className="text-muted">No leave requests</div> :
          leaves.map(l => (
            <div key={l._id} className="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <div className="fw-semibold">{l.type}</div>
                <div className="small text-muted">{new Date(l.startDate).toLocaleDateString()} → {new Date(l.endDate).toLocaleDateString()}</div>
              </div>
              <div className="badge bg-secondary">{l.status || "pending"}</div>
            </div>
          ))
        }
      </div>
    </div>
  );
}

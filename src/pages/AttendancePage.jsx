import React, { useEffect, useState } from "react";
import api from "../api";


export default function AttendancePage() {
  const [records, setRecords] = useState([]);
  const [msg, setMsg] = useState("");

  async function load() {
    const data = await api.fetchAttendance();
    setRecords(data || []);
  }

  useEffect(() => { load(); }, []);

  async function clockIn() {
    try { await api.clockIn(); setMsg("Clocked in"); load(); } catch { setMsg("Clock in failed"); }
    setTimeout(()=>setMsg(""),2000);
  }
  async function clockOut() {
    try { await api.clockOut(); setMsg("Clocked out"); load(); } catch { setMsg("Clock out failed"); }
    setTimeout(()=>setMsg(""),2000);
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Attendance</h4>
        <div>
          <button onClick={clockIn} className="btn btn-outline-primary btn-sm me-2">Clock In</button>
          <button onClick={clockOut} className="btn btn-outline-primary btn-sm">Clock Out</button>
        </div>
      </div>

      {msg && <div className="alert alert-success py-1">{msg}</div>}

      <div className="page-card">
        <h6>History</h6>
        <table className="table simple-table">
          <thead><tr><th>Date</th><th>In</th><th>Out</th></tr></thead>
          <tbody>
            {records.length === 0 ? <tr><td colSpan="3" className="text-center text-muted py-3">No records</td></tr> :
              records.map(r => (
                <tr key={r._id}>
                  <td>{new Date(r.date).toLocaleDateString()}</td>
                  <td>{r.clockIn ? new Date(r.clockIn).toLocaleTimeString() : "-"}</td>
                  <td>{r.clockOut ? new Date(r.clockOut).toLocaleTimeString() : "-"}</td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}

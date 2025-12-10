import React, { useEffect, useState } from "react";
import api from "../api";


export default function PayrollPage() {
  const [employeeId, setEmployeeId] = useState("");
  const [month, setMonth] = useState("");
  const [base, setBase] = useState("");
  const [deductions, setDeductions] = useState("");
  const [history, setHistory] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(()=>{ api.fetchPayroll().then(setHistory).catch(()=>{}); }, []);

  async function generate() {
    await api.generatePayroll({ employeeId, month, baseSalary: Number(base), deductions: Number(deductions) }).catch(()=>null);
    setMsg("Generated");
    setEmployeeId(""); setMonth(""); setBase(""); setDeductions("");
    api.fetchPayroll().then(setHistory).catch(()=>{});
    setTimeout(()=>setMsg(""),2000);
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Payroll</h4>
        <img src="https://images.unsplash.com/photo-1542223616-5d908d4b6f30?auto=format&fit=crop&w=120&q=60" alt="pay" style={{ height:56, width:56, objectFit:'cover' }} className="rounded" />
      </div>

      <div className="page-card mb-3">
        <div className="row g-2 align-items-end">
          <div className="col-sm-3"><input placeholder="Employee ID" value={employeeId} onChange={e=>setEmployeeId(e.target.value)} className="form-control" /></div>
          <div className="col-sm-2"><input placeholder="YYYY-MM" value={month} onChange={e=>setMonth(e.target.value)} className="form-control" /></div>
          <div className="col-sm-2"><input placeholder="Base" value={base} onChange={e=>setBase(e.target.value)} className="form-control" /></div>
          <div className="col-sm-2"><input placeholder="Deductions" value={deductions} onChange={e=>setDeductions(e.target.value)} className="form-control" /></div>
          <div className="col-auto"><button className="btn btn-success" onClick={generate}>Generate</button></div>
          <div className="col-auto"><div className="text-success small">{msg}</div></div>
        </div>
      </div>

      <h5>History</h5>
      <div className="list-group">
        {history.length === 0 ? <div className="text-muted">No payroll records</div> :
          history.map(p => (
            <div key={p._id} className="list-group-item d-flex justify-content-between">
              <div>{p.employee?.name || p.employee}</div>
              <div>{p.month}</div>
              <div>{p.netPay ?? (p.baseSalary - (p.deductions||0))}</div>
            </div>
          ))
        }
      </div>
    </div>
  );
}

import React from "react";

export default function EmployeeCard({ employee }) {
  return (
    <div className="employee-card d-flex gap-3 align-items-center">
      <img src={employee.photo || `https://i.pravatar.cc/56?u=${employee._id}`} alt="avatar" className="rounded-circle" style={{ width:56, height:56, objectFit:'cover' }} />
      <div>
        <div className="fw-semibold">{employee.name}</div>
        <div className="text-muted small">{employee.role}</div>
        <div className="text-muted small">{employee.email}</div>
      </div>
    </div>
  );
}

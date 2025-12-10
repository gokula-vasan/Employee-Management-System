import React from "react";

export default function SummaryCard({ title, value }) {
  return (
    <div className="summary-card text-center">
      <div className="small opacity-75">{title}</div>
      <div className="h3 fw-bold mt-2">{value}</div>
    </div>
  );
}

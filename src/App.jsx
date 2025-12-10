import React from "react";
import { Routes, Route, Navigate, BrowserRouter } from "react-router-dom";
import { useAuth } from "./authContext";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import EmployeesPage from "./pages/EmployeesPage";
import AttendancePage from "./pages/AttendancePage";
import LeaveRequestPage from "./pages/LeaveRequestPage";
import PayrollPage from "./pages/PayrollPage";
import { AuthProvider } from "./authContext";


function Protected({ children }) {
  const { isAuthenticated } = useAuth();
  const allowPublic = import.meta.env.VITE_ALLOW_PUBLIC_PAGES === "true";
  if (allowPublic) return children;
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <main className="app-container">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard" element={<Protected><DashboardPage /></Protected>} />
            <Route path="/employees" element={<Protected><EmployeesPage /></Protected>} />
            <Route path="/attendance" element={<Protected><AttendancePage /></Protected>} />
            <Route path="/leaverequest" element={<Protected><LeaveRequestPage /></Protected>} />
            <Route path="/payroll" element={<Protected><PayrollPage /></Protected>} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </AuthProvider>
    </BrowserRouter>
  );
}

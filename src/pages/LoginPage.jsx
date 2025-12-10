import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../authContext";
import "../style.css";

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    if (isAuthenticated) navigate("/dashboard", { replace: true });
  }, [isAuthenticated, navigate]);

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    const res = await login(email, password); 
    setBusy(false);
    if (res.ok) navigate("/dashboard", { replace: true });
    else setErr(res.message || "Login failed");
  }

  return (
    // 'center-card' provides the background, shadow, and main size (max-width: 480px or 450px from your CSS)
    <div className="center-card d-flex flex-column align-items-center">
      
      <h3 className="mb-4 text-center text-primary fw-bold fs-2">
        LOGIN
      </h3>
      
      {/* Reduced the form width to 85% of its parent (center-card) to give more internal padding/space */}
      <form onSubmit={onSubmit} className="w-85 mx-auto"> 

        {/* Email Input Group */}
        <div className="mb-4">
          <label className="form-label text-primary fw-semibold fs-5">Email</label>
          <input 
            type="email" 
            value={email} 
            onChange={e => setEmail(e.target.value)} 
            required 
            className="form-control form-control-lg" 
            placeholder="you@example.com" 
          />
        </div>
        
        {/* Password Input Group */}
        <div className="mb-5">
          <label className="form-label text-primary fw-semibold fs-5">Password</label>
          <input 
            type="password" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            required 
            className="form-control form-control-lg" 
            placeholder="Password" 
          />
        </div>
        
        {/* Error Alert */}
        {err && (
          <div className="alert alert-danger py-2 mb-4 small" role="alert">
            {err}
          </div>
        )}
        
        {/* Button Wrapper: Used d-grid and mx-auto to center a non-full-width button */}
        <div className="d-grid gap-2 col-8 mx-auto">
          <button 
            // Removed w-100 (full width) to let the 'col-8' wrapper control the size
            className="btn btn-primary btn-lg fw-bold" 
            disabled={busy}
            type="submit"
          >
            {busy ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Signing in...
              </>
            ) : (
              "Sign in"
            )}
          </button>
        </div>
        
        {/* Demo Text */}
        <div className="text-center text-muted small mt-4">
          Demo login available if backend not present.
        </div>
      </form>
    </div>
  );
}
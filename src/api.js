const BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, opts = {}) {
  const headers = opts.headers || {};
  try {
    const token = localStorage.getItem("token");
    if (token) headers.Authorization = `Bearer ${token}`;
  } catch {}
  const res = await fetch(BASE + path, { ...opts, headers: { "Content-Type": "application/json", ...headers } });
  if (!res.ok) {
    const text = await res.text().catch(()=>"");
    const err = new Error(res.statusText || "Request failed");
    err.status = res.status;
    err.body = text;
    throw err;
  }
  return res.status === 204 ? null : res.json().catch(()=>null);
}

export default {
  async login(email, password) {
    try {
      return await request("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
    } catch (e) {
      // fallback demo login
      if (e.status >= 400) throw e;
      return { token: "demo-token", user: { name: "Demo User", email } };
    }
  },

  async fetchEmployees() {
    try { return await request("/employees"); } catch { 
      return [
        { _id: "1", name: "Alice Johnson", role: "Engineer", email: "alice@example.com" },
        { _id: "2", name: "Bob Smith", role: "Designer", email: "bob@example.com" },
        { _id: "3", name: "Charlie K", role: "HR", email: "charlie@example.com" }
      ];
    }
  },

  async getDashboard() {
    try { return await request("/dashboard"); } catch { return { totalEmployees: 3, presentToday: 2, pendingLeaves: 1 }; }
  },

  async saveDashboard(payload) {
    try { return await request("/dashboard", { method: "POST", body: JSON.stringify(payload) }); } catch { return payload; }
  },

  async clockIn() { try { return await request("/attendance/clockin", { method: "POST" }); } catch { throw new Error("Clock in failed"); } },
  async clockOut() { try { return await request("/attendance/clockout", { method: "POST" }); } catch { throw new Error("Clock out failed"); } },

  async fetchAttendance() { try { return await request("/attendance/my"); } catch { return []; } },

  async fetchLeaves() { try { return await request("/leaves/my"); } catch { return []; } },
  async applyLeave(payload) { try { return await request("/leaves", { method: "POST", body: JSON.stringify(payload) }); } catch { return null; } },

  async fetchPayroll() { try { return await request("/payroll"); } catch { return []; } },
  async generatePayroll(payload) { try { return await request("/payroll/generate", { method: "POST", body: JSON.stringify(payload) }); } catch { return null; } }
};

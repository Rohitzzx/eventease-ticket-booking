import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(email, password);
      navigate(String(user.role).toUpperCase() === "ADMIN" ? "/admin" : "/");
    } catch (err) {
      const data = err.response?.data;
      setError(typeof data === "string" ? data : data?.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-[85vh] items-center justify-center px-4 py-10">
      <section className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <p className="font-semibold text-indigo-600">WELCOME BACK</p>
        <h1 className="mt-2 text-3xl font-bold">Login to EventEase</h1>
        <p className="mt-2 text-slate-500">Sign in to discover and book events.</p>

        {error && <p className="mt-5 rounded-lg bg-red-100 p-3 text-sm text-red-700">{error}</p>}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block font-medium">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              required className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-indigo-500"
              placeholder="you@example.com" />
          </div>
          <div>
            <label className="mb-1 block font-medium">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              required className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-indigo-500"
              placeholder="Enter your password" />
          </div>
          <button disabled={loading} className="w-full rounded-lg bg-indigo-600 p-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600">
          Don't have an account? <Link className="font-semibold text-indigo-600" to="/register">Register</Link>
        </p>
      </section>
    </main>
  );
}

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(name, email, password);
      alert("Registration successful. Please log in.");
      navigate("/login");
    } catch (err) {
      const data = err.response?.data;
      setError(typeof data === "string" ? data : data?.message || "Unable to register. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-[85vh] items-center justify-center px-4 py-10">
      <section className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <p className="font-semibold text-indigo-600">JOIN EVENTEASE</p>
        <h1 className="mt-2 text-3xl font-bold">Create account</h1>
        <p className="mt-2 text-slate-500">Register to book your next experience.</p>

        {error && <p className="mt-5 rounded-lg bg-red-100 p-3 text-sm text-red-700">{error}</p>}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block font-medium">Full name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} required
              className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-indigo-500"
              placeholder="Your name" />
          </div>
          <div>
            <label className="mb-1 block font-medium">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
              className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-indigo-500"
              placeholder="you@example.com" />
          </div>
          <div>
            <label className="mb-1 block font-medium">Password</label>
            <input type="password" minLength="6" value={password} onChange={(e) => setPassword(e.target.value)} required
              className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-indigo-500"
              placeholder="At least 6 characters" />
          </div>
          <button disabled={loading} className="w-full rounded-lg bg-indigo-600 p-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600">
          Already registered? <Link className="font-semibold text-indigo-600" to="/login">Login</Link>
        </p>
      </section>
    </main>
  );
}

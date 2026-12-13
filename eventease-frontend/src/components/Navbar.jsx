import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-slate-950 text-white px-5 py-4">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
        <Link to="/" className="text-2xl font-extrabold tracking-tight text-indigo-400">
          EventEase
        </Link>

        <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
          {user ? (
            <>
              <Link className="hover:text-indigo-300" to="/">Home</Link>
              <Link className="hover:text-indigo-300" to="/events">Events</Link>
              <Link className="hover:text-indigo-300" to="/my-bookings">My Bookings</Link>
              {String(user.role).toUpperCase() === "ADMIN" && (
                <Link className="font-bold text-indigo-300" to="/admin">Admin Dashboard</Link>
              )}
              <span className="text-slate-300">Hi, {user.name}</span>
              <button onClick={handleLogout} className="rounded-lg bg-red-600 px-4 py-2 hover:bg-red-700">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="hover:text-indigo-300" to="/login">Login</Link>
              <Link className="rounded-lg bg-indigo-600 px-4 py-2 hover:bg-indigo-700" to="/register">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Home() {
  const { user } = useAuth();

  return (
    <main>
      <section className="bg-gradient-to-br from-slate-950 via-indigo-950 to-indigo-800 px-5 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="font-semibold uppercase tracking-[0.2em] text-indigo-300">Discover · Book · Experience</p>
          <h1 className="mt-5 max-w-3xl text-5xl font-extrabold leading-tight md:text-6xl">
            Find your next unforgettable event.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-indigo-100">
            Welcome{user?.name ? `, ${user.name}` : ""}! Explore events, reserve your seats, and keep all your bookings in one place.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link to="/events" className="rounded-lg bg-indigo-500 px-6 py-3 font-semibold hover:bg-indigo-400">
              Explore Events
            </Link>
            <Link to="/my-bookings" className="rounded-lg border border-white/40 px-6 py-3 font-semibold hover:bg-white/10">
              My Bookings
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-16 md:grid-cols-3">
        {[
          ["Discover events", "Find events by title or location."],
          ["Book your seats", "Choose the number of tickets you need."],
          ["Manage bookings", "View your booking history and cancel eligible bookings."],
        ].map(([title, description]) => (
          <article key={title} className="rounded-2xl bg-white p-7 shadow-sm">
            <h2 className="text-xl font-bold">{title}</h2>
            <p className="mt-3 text-slate-600">{description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}

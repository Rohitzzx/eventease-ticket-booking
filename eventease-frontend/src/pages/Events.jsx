import { useEffect, useMemo, useState } from "react";
import api from "../api/axiosConfig.js";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [ticketCounts, setTicketCounts] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEvents = async () => {
    try {
      setError("");
      const response = await api.get("/events");
      setEvents(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load events. Please log in again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchEvents(); }, []);

  const filteredEvents = useMemo(() => {
    const value = search.trim().toLowerCase();
    if (!value) return events;
    return events.filter((event) =>
      `${event.title || ""} ${event.location || ""} ${event.eventCode || ""}`.toLowerCase().includes(value)
    );
  }, [events, search]);

  const handleBook = async (event) => {
    const ticketCount = Number(ticketCounts[event.id] || 1);
    if (!Number.isInteger(ticketCount) || ticketCount < 1) {
      alert("Ticket count must be at least 1.");
      return;
    }
    try {
      await api.post("/bookings", { eventId: event.id, ticketCount });
      alert("Tickets booked successfully!");
      await fetchEvents();
    } catch (err) {
      const data = err.response?.data;
      alert(typeof data === "string" ? data : data?.message || "Unable to book tickets.");
    }
  };

  if (loading) return <p className="py-20 text-center">Loading events...</p>;

  return (
    <main className="mx-auto max-w-7xl px-5 py-10">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="font-semibold text-indigo-600">WHAT'S HAPPENING</p>
          <h1 className="mt-2 text-4xl font-bold">Explore Events</h1>
          <p className="mt-2 text-slate-500">Find an event and reserve your seats.</p>
        </div>
        <input value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Search title, location or code..."
          className="w-full rounded-lg border border-slate-300 bg-white p-3 md:max-w-sm" />
      </div>

      {error && <p className="mt-6 rounded-lg bg-red-100 p-3 text-red-700">{error}</p>}

      {filteredEvents.length === 0 ? (
        <p className="mt-10 rounded-xl bg-white p-8 text-center text-slate-500">No events found.</p>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredEvents.map((event) => (
            <article key={event.id} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex-1">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-xl font-bold">{event.title}</h2>
                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">{event.eventCode}</span>
                </div>
                <p className="mt-3 text-slate-600">{event.description || "Join us for this event."}</p>
                <div className="mt-5 space-y-2 text-sm text-slate-600">
                  <p><strong>Location:</strong> {event.location}</p>
                  <p><strong>Date:</strong> {event.eventDate ? new Date(event.eventDate).toLocaleString() : "Not specified"}</p>
                  <p><strong>Available seats:</strong> {event.availableSeats} / {event.totalSeats}</p>
                  <p className="text-lg font-bold text-slate-900">₹{event.ticketPrice}</p>
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <input type="number" min="1" max={event.availableSeats} value={ticketCounts[event.id] || 1}
                  onChange={(e) => setTicketCounts((old) => ({ ...old, [event.id]: e.target.value }))}
                  className="w-24 rounded-lg border border-slate-300 p-2" />
                <button disabled={!event.availableSeats} onClick={() => handleBook(event)}
                  className="flex-1 rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300">
                  {event.availableSeats ? "Book Tickets" : "Sold Out"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

import { useEffect, useState } from "react";
import api from "../api/axiosConfig.js";

const emptyForm = {
  title: "",
  description: "",
  location: "",
  eventDate: "",
  totalSeats: 1,
  ticketPrice: "",
  eventCode: "",
};

export default function Admin() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchEvents = async () => {
    try {
      setError("");
      const response = await api.get("/events");
      setEvents(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      const data = err.response?.data;
      setError(typeof data === "string" ? data : data?.message || "Unable to load events. Check your admin access.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchEvents(); }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const totalSeats = Number(form.totalSeats);
    const ticketPrice = Number(form.ticketPrice);

    if (!Number.isInteger(totalSeats) || totalSeats < 1) {
      setError("Total seats must be a positive whole number.");
      return;
    }
    if (!Number.isFinite(ticketPrice) || ticketPrice < 0) {
      setError("Ticket price must be zero or greater.");
      return;
    }

    const eventData = { ...form, totalSeats, ticketPrice };

    try {
      setSaving(true);
      if (editingId !== null) {
        await api.put(`/events/${editingId}`, eventData);
        alert("Event updated successfully!");
      } else {
        await api.post("/events", eventData);
        alert("Event created successfully!");
      }
      resetForm();
      await fetchEvents();
    } catch (err) {
      const data = err.response?.data;
      setError(typeof data === "string" ? data : data?.message || "Unable to save event. Check the details and admin access.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (event) => {
    setEditingId(event.id);
    setForm({
      title: event.title || "",
      description: event.description || "",
      location: event.location || "",
      eventDate: event.eventDate ? event.eventDate.slice(0, 16) : "",
      totalSeats: event.totalSeats ?? 1,
      ticketPrice: event.ticketPrice ?? 0,
      eventCode: event.eventCode || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;
    try {
      await api.delete(`/events/${id}`);
      alert("Event deleted successfully!");
      await fetchEvents();
    } catch (err) {
      const data = err.response?.data;
      alert(typeof data === "string" ? data : data?.message || "Unable to delete event.");
    }
  };

  const totalSeats = events.reduce((sum, event) => sum + (event.totalSeats || 0), 0);
  const availableSeats = events.reduce((sum, event) => sum + (event.availableSeats || 0), 0);

  if (loading) return <p className="py-20 text-center">Loading dashboard...</p>;

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="font-semibold text-indigo-600">EVENTEASE ADMIN</p>
          <h1 className="mt-2 text-4xl font-bold">Admin Dashboard</h1>
          <p className="mt-2 text-slate-500">Create, update and manage events.</p>
        </div>

        <section className="mb-10 grid gap-5 sm:grid-cols-3">
          {[
            ["Total Events", events.length],
            ["Total Seats", totalSeats],
            ["Available Seats", availableSeats],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-slate-500">{label}</p>
              <p className="mt-2 text-3xl font-bold">{value}</p>
            </div>
          ))}
        </section>

        <section className="mb-10 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-2xl font-bold">{editingId !== null ? "Update Event" : "Create New Event"}</h2>
          {error && <p className="mb-5 rounded-lg bg-red-100 p-3 text-red-700">{error}</p>}

          <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
            <label className="font-medium">Event Title
              <input name="title" value={form.title} onChange={handleChange} required
                className="mt-2 w-full rounded-lg border border-slate-300 p-3" placeholder="Java Developer Meetup" />
            </label>
            <label className="font-medium">Event Code
              <input name="eventCode" value={form.eventCode} onChange={handleChange} required
                className="mt-2 w-full rounded-lg border border-slate-300 p-3" placeholder="JAVA2027" />
            </label>
            <label className="font-medium">Location
              <input name="location" value={form.location} onChange={handleChange} required
                className="mt-2 w-full rounded-lg border border-slate-300 p-3" placeholder="Pune" />
            </label>
            <label className="font-medium">Event Date
              <input type="datetime-local" name="eventDate" value={form.eventDate} onChange={handleChange} required
                className="mt-2 w-full rounded-lg border border-slate-300 p-3" />
            </label>
            <label className="font-medium">Total Seats
              <input type="number" min="1" step="1" name="totalSeats" value={form.totalSeats} onChange={handleChange} required
                className="mt-2 w-full rounded-lg border border-slate-300 p-3" />
            </label>
            <label className="font-medium">Ticket Price (₹)
              <input type="number" min="0" step="0.01" name="ticketPrice" value={form.ticketPrice} onChange={handleChange} required
                className="mt-2 w-full rounded-lg border border-slate-300 p-3" />
            </label>
            <label className="font-medium md:col-span-2">Description
              <textarea name="description" value={form.description} onChange={handleChange} rows="3"
                className="mt-2 w-full rounded-lg border border-slate-300 p-3" placeholder="Describe your event..." />
            </label>
            <div className="flex gap-3 md:col-span-2">
              <button disabled={saving} className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
                {saving ? "Saving..." : editingId !== null ? "Update Event" : "Create Event"}
              </button>
              {editingId !== null && (
                <button type="button" onClick={resetForm} className="rounded-lg bg-slate-200 px-6 py-3 font-semibold hover:bg-slate-300">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-2xl font-bold">Manage Events</h2>
          {events.length === 0 ? (
            <p className="text-slate-500">No events available.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b text-sm text-slate-500">
                    <th className="p-3">Event</th><th className="p-3">Location</th>
                    <th className="p-3">Seats</th><th className="p-3">Price</th><th className="p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {events.map((event) => (
                    <tr key={event.id} className="border-b last:border-0">
                      <td className="p-3"><p className="font-semibold">{event.title}</p><p className="text-sm text-slate-500">{event.eventCode}</p></td>
                      <td className="p-3">{event.location}</td>
                      <td className="p-3">{event.availableSeats}/{event.totalSeats}</td>
                      <td className="p-3">₹{event.ticketPrice}</td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <button onClick={() => handleEdit(event)} className="rounded-lg bg-indigo-100 px-3 py-2 text-indigo-700">Edit</button>
                          <button onClick={() => handleDelete(event.id)} className="rounded-lg bg-red-100 px-3 py-2 text-red-700">Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

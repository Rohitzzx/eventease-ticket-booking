import { useEffect, useState } from "react";
import api from "../api/axiosConfig.js";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookings = async () => {
    try {
      setError("");
      const response = await api.get("/bookings/my");
      setBookings(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load your bookings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  const cancelBooking = async (bookingId) => {
    if (!window.confirm("Do you want to cancel this booking?")) return;
    try {
      await api.put(`/bookings/${bookingId}/cancel`);
      alert("Booking cancelled successfully.");
      await fetchBookings();
    } catch (err) {
      const data = err.response?.data;
      alert(typeof data === "string" ? data : data?.message || "Unable to cancel booking.");
    }
  };

  if (loading) return <p className="py-20 text-center">Loading your bookings...</p>;

  return (
    <main className="mx-auto max-w-6xl px-5 py-10">
      <p className="font-semibold text-indigo-600">YOUR ACTIVITY</p>
      <h1 className="mt-2 text-4xl font-bold">My Bookings</h1>
      {error && <p className="mt-6 rounded-lg bg-red-100 p-3 text-red-700">{error}</p>}

      {bookings.length === 0 ? (
        <p className="mt-8 rounded-xl bg-white p-8 text-center text-slate-500">You haven't made any bookings yet.</p>
      ) : (
        <div className="mt-8 space-y-4">
          {bookings.map((booking) => (
            <article key={booking.id} className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-white p-6 shadow-sm">
              <div>
                <h2 className="text-xl font-bold">{booking.eventTitle}</h2>
                <p className="mt-1 text-sm text-slate-500">Booking #{booking.id} · Event #{booking.eventId}</p>
                <p className="mt-2 text-sm text-slate-600">Tickets: {booking.ticketCount} · Total: ₹{booking.totalPrice}</p>
                <p className="mt-1 text-sm text-slate-600">Booked: {booking.bookingDate ? new Date(booking.bookingDate).toLocaleString() : "—"}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`rounded-full px-3 py-1 text-sm font-semibold ${booking.status === "BOOKED" ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-600"}`}>
                  {booking.status}
                </span>
                {booking.status === "BOOKED" && (
                  <button onClick={() => cancelBooking(booking.id)}
                    className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700">
                    Cancel
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

import { useEffect, useState } from "react";
import API from "../services/api";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("access");

    if (!token) {
      alert("Please login first");
      return;
    }

    API.get("requirements/my-bookings/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => {
        setBookings(response.data);
      })
      .catch((error) => {
        alert(JSON.stringify(error.response?.data));
      });
  }, []);

  return (
    <div className="page">
      <h1>My Bookings</h1>

      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        bookings.map((booking) => (
          <div className="listing-card" key={booking.id}>
            <div className="listing-content">
              <h2>Booking #{booking.id}</h2>

              <p>
                <strong>Listing ID:</strong> {booking.listing}
              </p>

              <p>
                <strong>Start Date:</strong> {booking.start_date}
              </p>

              <p>
                <strong>End Date:</strong> {booking.end_date}
              </p>

              <p>
                <strong>Message:</strong> {booking.message}
              </p>

              <p>
                <strong>Status:</strong> {booking.status}
              </p>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
import { useEffect, useState } from "react";
import API from "../services/api";

export default function OwnerDashboard() {
  const [stats, setStats] = useState(null);
  const [requests, setRequests] = useState([]);

  const approveRequest = async (id) => {
    const token = localStorage.getItem("access");

    try {
      await API.patch(
        `requirements/${id}/approve/`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Booking Approved");
      window.location.reload();
    } catch (error) {
      alert(JSON.stringify(error.response?.data));
    }
  };

  const rejectRequest = async (id) => {
    const token = localStorage.getItem("access");

    try {
      await API.patch(
        `requirements/${id}/reject/`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Booking Rejected");
      window.location.reload();
    } catch (error) {
      alert(JSON.stringify(error.response?.data));
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("access");

    if (!token) {
      alert("Please login first");
      return;
    }

    const fetchData = async () => {
      try {
        const dashboardResponse = await API.get("listings/dashboard/", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const requestsResponse = await API.get("requirements/", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setStats(dashboardResponse.data);
        setRequests(requestsResponse.data);
      } catch (error) {
        console.log(error.response?.data);
        alert(JSON.stringify(error.response?.data));
      }
    };

    fetchData();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Owner Dashboard</h1>

      {stats && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: "10px",
            marginBottom: "30px",
          }}
        >
          <div style={cardStyle}>
            <h3>Total Listings</h3>
            <p>{stats.total_listings}</p>
          </div>

          <div style={cardStyle}>
            <h3>Total Requests</h3>
            <p>{stats.total_requests}</p>
          </div>

          <div style={cardStyle}>
            <h3>Approved</h3>
            <p>{stats.approved_bookings}</p>
          </div>

          <div style={cardStyle}>
            <h3>Rejected</h3>
            <p>{stats.rejected_bookings}</p>
          </div>

          <div style={cardStyle}>
            <h3>Pending</h3>
            <p>{stats.pending_bookings}</p>
          </div>
        </div>
      )}

      <h2>Booking Requests</h2>

      {requests.length === 0 ? (
        <p>No booking requests found.</p>
      ) : (
        requests.map((req) => (
          <div
            key={req.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "15px",
              marginBottom: "15px",
            }}
          >
            <p>
              <strong>Request ID:</strong> {req.id}
            </p>

            <p>
              <strong>Listing:</strong> {req.listing}
            </p>

            <p>
              <strong>Start Date:</strong> {req.start_date}
            </p>

            <p>
              <strong>End Date:</strong> {req.end_date}
            </p>

            <p>
              <strong>Message:</strong> {req.message}
            </p>

            <p>
              <strong>Status:</strong> {req.status}
            </p>

            {req.status === "PENDING" && (
              <>
                <button onClick={() => approveRequest(req.id)}>
                  Approve
                </button>

                <button
                  onClick={() => rejectRequest(req.id)}
                  style={{ marginLeft: "10px" }}
                >
                  Reject
                </button>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
}

const cardStyle = {
  border: "1px solid #ccc",
  borderRadius: "8px",
  padding: "15px",
  textAlign: "center",
};
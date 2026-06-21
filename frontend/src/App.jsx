import { Routes, Route, Link, useNavigate } from "react-router-dom";
import "./App.css";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateListing from "./pages/CreateListing";
import ListingDetail from "./pages/ListingDetail";
import OwnerDashboard from "./pages/OwnerDashboard";
import Favorites from "./pages/Favorites";
import MapPage from "./pages/MapPage";
import MyBookings from "./pages/MyBookings";
import Profile from "./pages/Profile";

function App() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    alert("Logged out successfully");
    navigate("/login");
  };

  return (
    <div>
      <nav className="navbar">
        <Link to="/">RentBizz</Link>
        <Link to="/">Home</Link>
        <Link to="/create">Create Listing</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/favorites">Favorites</Link>
        <Link to="/bookings">My Bookings</Link>
        <Link to="/map">Map</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>

        <button
          onClick={handleLogout}
          style={{
            background: "#ef4444",
            color: "white",
            border: "none",
            padding: "8px 12px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/create" element={<CreateListing />} />
        <Route path="/listings/:id" element={<ListingDetail />} />
        <Route path="/dashboard" element={<OwnerDashboard />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/bookings" element={<MyBookings />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  );
}

export default App;
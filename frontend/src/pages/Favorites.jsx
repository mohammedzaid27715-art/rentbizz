import { useEffect, useState } from "react";
import API from "../services/api";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("access");

    if (!token) {
      alert("Please login first");
      return;
    }

    API.get("listings/favorites/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => {
        setFavorites(response.data);
      })
      .catch((error) => {
        alert(JSON.stringify(error.response?.data));
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Favorites</h1>

      {favorites.length === 0 ? (
        <p>No favorites yet.</p>
      ) : (
        favorites.map((fav) => (
          <div
            key={fav.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "8px",
            }}
          >
            <p>
              <strong>Favorite ID:</strong> {fav.id}
            </p>

            <p>
              <strong>Listing ID:</strong> {fav.listing}
            </p>

            <p>
              <strong>Added At:</strong> {fav.created_at}
            </p>
          </div>
        ))
      )}
    </div>
  );
}
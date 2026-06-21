import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

export default function Home() {
  const [listings, setListings] = useState([]);

  useEffect(() => {
    API.get("listings/")
      .then((response) => {
        setListings(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;

    if (imagePath.startsWith("http")) {
      return imagePath;
    }

    return `http://127.0.0.1:8000${imagePath}`;
  };

  return (
    <div className="page">
      <h1>Find rentals near you</h1>
      <p>Browse bikes, cars, electronics, houses and more.</p>

      <div className="card-grid">
        {listings.map((listing) => (
          <div className="listing-card" key={listing.id}>
            {listing.image && (
              <img src={getImageUrl(listing.image)} alt={listing.title} />
            )}

            <div className="listing-content">
              <h2>{listing.title}</h2>
              <p>{listing.description}</p>

              <p>
                <strong>Category:</strong> {listing.category}
              </p>

              <p className="price">₹{listing.price_per_day}/day</p>

              <p>
                <strong>Address:</strong> {listing.address}
              </p>

              <p>⭐ {listing.average_rating}</p>

              <Link className="btn" to={`/listings/${listing.id}`}>
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
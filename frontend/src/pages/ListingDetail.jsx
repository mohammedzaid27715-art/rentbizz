import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

export default function ListingDetail() {
  const { id } = useParams();

  const [listing, setListing] = useState(null);
  const [error, setError] = useState("");

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [message, setMessage] = useState("");

  const [rating, setRating] = useState("5");
  const [comment, setComment] = useState("");

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const response = await API.get(`listings/${id}/`);
        setListing(response.data);
      } catch (error) {
        setError(JSON.stringify(error.response?.data));
      }
    };

    fetchListing();
  }, [id]);

  const refreshListing = async () => {
    try {
      const response = await API.get(`listings/${id}/`);
      setListing(response.data);
    } catch (error) {
      setError(JSON.stringify(error.response?.data));
    }
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith("http")) return imagePath;
    return `http://127.0.0.1:8000${imagePath}`;
  };

  const addFavorite = async () => {
    const token = localStorage.getItem("access");

    if (!token) {
      alert("Please login first");
      return;
    }

    try {
      await API.post(
        `listings/${id}/favorite/`,
        { listing: id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Added to favorites ❤️");
    } catch (error) {
      alert(JSON.stringify(error.response?.data));
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("access");

    if (!token) {
      alert("Please login first");
      return;
    }

    try {
      await API.post(
        "requirements/",
        {
          listing: id,
          start_date: startDate,
          end_date: endDate,
          message: message,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Booking request sent successfully");
      setStartDate("");
      setEndDate("");
      setMessage("");
    } catch (error) {
      alert(JSON.stringify(error.response?.data));
    }
  };

  const handleReview = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("access");

    if (!token) {
      alert("Please login first");
      return;
    }

    try {
      await API.post(
        `listings/${id}/review/`,
        {
          rating: rating,
          comment: comment,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Review added successfully");
      setRating("5");
      setComment("");
      refreshListing();
    } catch (error) {
      alert(JSON.stringify(error.response?.data));
    }
  };

  if (error) {
    return <h2 style={{ padding: "20px" }}>Error: {error}</h2>;
  }

  if (!listing) {
    return <h2 style={{ padding: "20px" }}>Loading...</h2>;
  }

  return (
    <div className="detail-container">
      <h1 className="detail-title">{listing.title}</h1>

      {listing.image && (
        <img
          className="detail-image"
          src={getImageUrl(listing.image)}
          alt={listing.title}
        />
      )}

      <p>{listing.description}</p>

      <p>
        <strong>Category:</strong> {listing.category}
      </p>

      <p className="detail-price">₹{listing.price_per_day}/day</p>

      <p>
        <strong>Address:</strong> {listing.address}
      </p>

      <p>
        <strong>Rating:</strong> ⭐ {listing.average_rating}
      </p>

      <button className="submit-btn" onClick={addFavorite}>
        ❤️ Add to Favorites
      </button>

      <div className="review-box">
        <h2>Send Booking Request</h2>

        <form onSubmit={handleBooking}>
          <div className="form-group">
            <label>Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Message to owner</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button className="submit-btn" type="submit">
            Request Booking
          </button>
        </form>
      </div>

      <div className="review-box">
        <h2>Add Review</h2>

        <form onSubmit={handleReview}>
          <div className="form-group">
            <label>Rating</label>
            <select value={rating} onChange={(e) => setRating(e.target.value)}>
              <option value="5">5 - Excellent</option>
              <option value="4">4 - Good</option>
              <option value="3">3 - Average</option>
              <option value="2">2 - Poor</option>
              <option value="1">1 - Bad</option>
            </select>
          </div>

          <div className="form-group">
            <label>Comment</label>
            <textarea
              placeholder="Write your review"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </div>

          <button className="submit-btn" type="submit">
            Submit Review
          </button>
        </form>
      </div>

      <div className="review-box">
        <h2>Reviews</h2>

        {listing.reviews.length === 0 ? (
          <p>No reviews yet.</p>
        ) : (
          listing.reviews.map((review) => (
            <div className="review-card" key={review.id}>
              <p>⭐ {review.rating}</p>
              <p>{review.comment}</p>
              <p>
                <strong>By:</strong> {review.user}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
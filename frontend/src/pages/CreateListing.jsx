import { useState } from "react";
import API from "../services/api";

function CreateListing() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("bike");
  const [price, setPrice] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [address, setAddress] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("access");

    if (!token) {
      alert("Please login first");
      return;
    }

    const formData = new FormData();

    formData.append("title", title);
    formData.append("description", description);
    formData.append("category", category);
    formData.append("price_per_day", price);
    formData.append("latitude", latitude);
    formData.append("longitude", longitude);
    formData.append("address", address);
    formData.append("is_available", "true");

    if (image) {
      formData.append("image", image);
    }

    try {
      await API.post("listings/", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Listing Created Successfully");
    } catch (error) {
      console.log(error);
      alert(JSON.stringify(error.response?.data));
    }
  };

  return (
    <div className="form-container">
      <h1>Create Listing</h1>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input
            placeholder="Honda Activa 6G"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            placeholder="Describe your rental item"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="bike">Bike</option>
            <option value="car">Car</option>
            <option value="house">House</option>
            <option value="electronics">Electronics</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Price Per Day</label>
          <input
            type="number"
            placeholder="500"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Latitude</label>
          <input
            placeholder="12.9716"
            value={latitude}
            onChange={(e) => setLatitude(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Longitude</label>
          <input
            placeholder="77.5946"
            value={longitude}
            onChange={(e) => setLongitude(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Address</label>
          <input
            placeholder="MG Road, Bangalore"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />
        </div>

        <button className="submit-btn" type="submit">
          Create Listing
        </button>
      </form>
    </div>
  );
}

export default CreateListing;
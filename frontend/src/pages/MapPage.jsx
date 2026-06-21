import { useEffect, useState } from "react";
import API from "../services/api";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",

  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",

  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function MapPage() {

  const [listings, setListings] = useState([]);

  useEffect(() => {

    API.get("listings/")

      .then((response) => {

        setListings(response.data);

      })

      .catch((error) => {

        console.log(error);

      });

  }, []);

  return (

    <div style={{ padding: "20px" }}>

      <h1>RentBizz Map</h1>

      <MapContainer

        center={[12.9716, 77.5946]}

        zoom={11}

        style={{
          height: "600px",
          width: "100%",
        }}
      >

        <TileLayer

          attribution='&copy; OpenStreetMap contributors'

          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"

        />

        {listings.map((listing) => (

          <Marker

            key={listing.id}

            position={[
              listing.latitude,
              listing.longitude,
            ]}
          >

            <Popup>

              <h3>{listing.title}</h3>

              <p>{listing.description}</p>

              <p>

                ₹{listing.price_per_day}/day

              </p>

              <p>

                {listing.address}

              </p>

            </Popup>

          </Marker>

        ))}

      </MapContainer>

    </div>

  );
}
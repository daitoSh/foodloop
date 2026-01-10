import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Navigation } from "lucide-react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";

/* ================= ICONS ================= */

const greenIcon = new L.Icon({
  iconUrl: "https://maps.gstatic.com/mapfiles/ms2/micons/green-dot.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

const yellowIcon = new L.Icon({
  iconUrl: "https://maps.gstatic.com/mapfiles/ms2/micons/yellow-dot.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

const blueIcon = new L.Icon({
  iconUrl: "https://maps.gstatic.com/mapfiles/ms2/micons/blue-dot.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

/* ================= DATA ================= */

const FOOD_LISTINGS = [
  {
    id: 1,
    title: "Fresh Vegetables",
    donor: "Green Garden Restaurant",
    status: "available",
    lat: 28.6139,
    lng: 77.209,
  },
  {
    id: 2,
    title: "Bakery Items",
    donor: "Sweet Dreams Bakery",
    status: "available",
    lat: 28.618,
    lng: 77.215,
  },
  {
    id: 3,
    title: "Prepared Meals",
    donor: "Community Kitchen",
    status: "claimed",
    lat: 28.61,
    lng: 77.205,
  },
];

/* ================= FLY TO ================= */

const FlyToLocation = ({ center }: { center: [number, number] }) => {
  const map = useMap();

  useEffect(() => {
    map.flyTo(center, 15, {
      animate: true,
      duration: 1.2,
    });
  }, [center, map]);

  return null;
};

/* ================= COMPONENT ================= */

const Map = () => {
  const [mapCenter, setMapCenter] = useState<[number, number]>([
    28.6139,
    77.209,
  ]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6">

            {/* ================= SIDEBAR ================= */}
            <div className="lg:w-1/3">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold mb-4">
                  Nearby Listings
                </h2>

                {FOOD_LISTINGS.map((item) => (
                  <div
                    key={item.id}
                    onClick={() =>
                      setMapCenter([item.lat, item.lng])
                    }
                    className="border rounded-lg p-3 mb-3 cursor-pointer hover:bg-gray-50"
                  >
                    <h4 className="font-medium">{item.title}</h4>
                    <p className="text-sm text-gray-600">
                      {item.donor}
                    </p>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        item.status === "available"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* ================= MAP ================= */}
            <div className="lg:w-2/3">
              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="bg-gray-100 p-4 border-b flex justify-between items-center">
                  <h2 className="text-xl font-semibold">
                    Food Locations Map
                  </h2>
                  <button
                    onClick={() =>
                      setMapCenter([28.6139, 77.209])
                    }
                    className="bg-green-600 text-white px-4 py-2 rounded-md flex items-center"
                  >
                    <Navigation className="h-4 w-4 mr-2" />
                    My Location
                  </button>
                </div>

                <div className="h-[600px] w-full">
                  {/* @ts-ignore react-leaflet v4 typing issue */}
                  <MapContainer
                    center={mapCenter}
                    zoom={13}
                    style={{ height: "100%", width: "100%" }}
                  >
                    <FlyToLocation center={mapCenter} />

                    <TileLayer
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    {/* USER LOCATION */}
                    {/* @ts-ignore icon typing issue */}
                    <Marker position={mapCenter} icon={blueIcon}>
                      <Popup>Your Location</Popup>
                    </Marker>

                    {/* FOOD MARKERS */}
                    {FOOD_LISTINGS.map((item) => (
                      // @ts-ignore icon typing issue
                      <Marker
                        key={item.id}
                        position={[item.lat, item.lng]}
                        icon={
                          item.status === "available"
                            ? greenIcon
                            : yellowIcon
                        }
                      >
                        <Popup>
                          <strong>{item.title}</strong>
                          <br />
                          {item.donor}
                          <br />
                          Status: {item.status}
                        </Popup>
                      </Marker>
                    ))}
                  </MapContainer>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Map;

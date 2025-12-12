import React, { useEffect, useState } from "react";
import axios from "axios";
import HouseCard from "../components/HouseCard";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000/api";

export default function HouseListPage() {
  const [houses, setHouses] = useState([]);

  useEffect(() => {
    axios.get(`${API_BASE}/houses`).then((res) => setHouses(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <h1 className="text-2xl font-bold mb-4">Available Houses</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {houses.map((h) => (
          <HouseCard key={h.id} house={h} />
        ))}
      </div>
    </div>
  );
}

import React, { use, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import FloorPlan from "../components/FloorPlan";
import RoomPanel from "../components/RoomPanel";
import RequestModal from "../components/RequestModal";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000/api";

export default function HouseDetailPage() {
  const { id } = useParams();
  const [house, setHouse] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [room_id, setRoomId] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    async function load() {
      const houseRes = await axios.get(`${API_BASE}/houses/${id}`);
      const roomsRes = await axios.get(`${API_BASE}/houses/${id}/rooms`);

      setHouse(houseRes.data);
      setRooms(roomsRes.data);
      setSelectedRoom(roomsRes.data[0] || null);
    }
    load();
  }, [id]);

  useEffect(() => {
    if (room_id && rooms.length > 0) {
      const room = rooms.find((r) => r.id === room_id);
      setSelectedRoom(room || null);
    }
  }, [room_id, rooms]);

  if (!house) return <div className="p-6">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white p-4 shadow-sm">
        <h1 className="text-2xl font-bold">{house.title}</h1>
        <p className="text-gray-500">{house.address}</p>
      </header>

      <main className="max-w-6xl mx-auto p-4 grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 bg-white p-4 rounded-xl shadow-sm">
          <FloorPlan rooms={rooms} onSelect={setRoomId} />
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm">
          <RoomPanel
            room={selectedRoom}
            onRequestViewing={() => setShowModal(true)}
          />
        </div>
      </main>

      {showModal && (
        <RequestModal
          room={selectedRoom}
          onClose={() => setShowModal(false)}
          onSuccess={() => {
            alert("Viewing request submitted!");
            setShowModal(false);
          }}
          apiBase={API_BASE}
        />
      )}
    </div>
  );
}

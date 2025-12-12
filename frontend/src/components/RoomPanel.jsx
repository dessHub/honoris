import React from "react";
const FILE_URL = import.meta.env.VITE_FILE_SERVER;

export default function RoomPanel({ room, onRequestViewing }) {
  console.log("RoomPanel render====", room);
  if (!room) {
    return (
      <div>
        <h2 className="text-base font-semibold">Room details</h2>
        <p className="mt-2 text-sm text-gray-600">
          Select a room on the floor plan to see more information, or request a
          viewing for the whole house.
        </p>
        <button
          onClick={onRequestViewing}
          className="mt-4 inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700"
        >
          Request viewing
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <h2 className="text-base font-semibold">{room.name}</h2>
      <p className="mt-1 text-xs text-gray-500">{room.dimensions}</p>
      <p className="mt-3 text-sm text-gray-700 flex-1">{room.description}</p>

      {room.images?.length ? (
        <div className="mt-3">
          <div className="w-full aspect-video overflow-hidden rounded-lg bg-gray-100">
            <img
              src={FILE_URL + room.images[0]}
              alt={room.name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      ) : null}

      <button
        onClick={onRequestViewing}
        className="mt-4 inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700"
      >
        Request viewing for this room
      </button>
    </div>
  );
}

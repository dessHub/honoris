import { Link } from "react-router-dom";
const FILE_URL = import.meta.env.VITE_FILE_SERVER;

export default function HouseCard({ house }) {
  return (
    <Link
      to={`/houses/${house.id}`}
      className="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden"
    >
      <img
        src={FILE_URL + house.thumbnail}
        className="w-full h-40 object-cover"
        alt={house.title}
      />

      <div className="p-4">
        <h3 className="font-semibold text-lg">{house.title}</h3>
        <p className="text-sm text-gray-500">{house.address}</p>

        <p className="text-indigo-600 font-semibold mt-2">
          ${house.price.toLocaleString()}
        </p>

        <p className="text-xs text-gray-600 mt-2">{house.summary}</p>
      </div>
    </Link>
  );
}

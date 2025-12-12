import React from "react";
const FILE_URL = import.meta.env.VITE_FILE_SERVER;

export default function HouseSummary({ house }) {
  if (!house) return null;

  const priceLabel =
    house.price && house.currency
      ? new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: house.currency,
        }).format(house.price)
      : null;

  return (
    <section className="bg-white rounded-xl shadow-sm p-4 flex flex-col gap-4 md:flex-row">
      <div className="flex-1">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-semibold">Overview</h2>
          {priceLabel && (
            <span className="text-indigo-700 font-semibold text-base">
              {priceLabel}
            </span>
          )}
        </div>
        <p className="text-sm text-gray-700">{house.summary}</p>
        <ul className="mt-3 flex flex-wrap gap-2 text-xs">
          {house.features?.map((feature) => (
            <li
              key={feature}
              className="px-2 py-1 bg-gray-100 rounded-full text-gray-700"
            >
              {feature}
            </li>
          ))}
        </ul>
      </div>

      {house.images?.length ? (
        <div className="w-full md:w-64 flex gap-2 justify-end">
          {house.images.slice(0, 2).map((src) => (
            <div
              key={src}
              className="w-1/2 md:w-1/2 aspect-video overflow-hidden rounded-lg bg-gray-100"
            >
              <img
                src={FILE_URL + src}
                alt="House"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}

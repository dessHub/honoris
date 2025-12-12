import React, { useMemo } from "react";

function polygonToPoints(polygon) {
  return polygon.map(([x, y]) => `${x},${y}`).join(" ");
}

function centroid(polygon) {
  if (!polygon || polygon.length === 0) return [0, 0];
  const n = polygon.length;
  const sum = polygon.reduce((acc, [x, y]) => [acc[0] + x, acc[1] + y], [0, 0]);
  return [sum[0] / n, sum[1] / n];
}

export default function FloorPlan({
  rooms,
  onSelect,
  width = 380,
  height = 260,
}) {
  const polygons = useMemo(
    () =>
      (rooms || []).map((room) => ({
        id: room.id,
        name: room.name,
        polygon: room.polygon || [],
        points: polygonToPoints(room.polygon || []),
        centroid: centroid(room.polygon || []),
      })),
    [rooms]
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-base font-semibold">Floor plan</h2>
        <span className="text-xs text-gray-500">
          Tap or click a room to view details.
        </span>
      </div>

      <div className="border border-gray-200 rounded-lg overflow-hidden bg-gray-50">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full"
          style={{ maxWidth: `${width}px`, display: "block" }}
        >
          <rect x="0" y="0" width={width} height={height} fill="#f8fafc" />
          {polygons.map((pg, idx) => (
            <g
              key={pg.id}
              className="cursor-pointer"
              onClick={() => onSelect?.(pg.id)}
            >
              <polygon
                points={pg.points}
                stroke="#4b5563"
                strokeWidth="1"
                fill={
                  idx % 2 === 0
                    ? "rgba(79,70,229,0.12)"
                    : "rgba(37,99,235,0.08)"
                }
              />
              <text
                x={pg.centroid[0]}
                y={pg.centroid[1]}
                textAnchor="middle"
                alignmentBaseline="middle"
                fontSize="9"
                fill="#111827"
              >
                {pg.name}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

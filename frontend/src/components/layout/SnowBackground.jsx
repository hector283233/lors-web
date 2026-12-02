import { Snowflake } from "../ui/Icons";

// x and y in % of the page, size in px, opacity, rotation in degrees
const FLAKES = [
  [3, 1.5, 90, 0.1, 0], [88, 4, 60, 0.12, 20], [46, 9, 34, 0.1, 10], [94, 13, 120, 0.08, 15],
  [6, 17, 48, 0.12, 30], [70, 21, 30, 0.12, 5], [2, 26, 130, 0.07, 12], [90, 30, 44, 0.11, 25],
  [40, 35, 26, 0.12, 0], [96, 39, 90, 0.08, 40], [4, 44, 40, 0.12, 18], [60, 48, 70, 0.07, 8],
  [1, 53, 100, 0.08, 22], [92, 57, 36, 0.12, 10], [30, 61, 28, 0.12, 35], [94, 66, 110, 0.07, 5],
  [5, 71, 56, 0.1, 28], [72, 75, 32, 0.12, 14], [3, 80, 120, 0.07, 0], [90, 84, 50, 0.11, 20],
  [48, 88, 30, 0.12, 8], [8, 93, 70, 0.09, 16], [86, 96, 90, 0.08, 30],
];

export default function SnowBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden text-brand">
      {FLAKES.map(([x, y, size, opacity, rotate], index) => (
        <Snowflake
          key={index}
          strokeWidth={size > 80 ? 2 : 3.2}
          className="absolute"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            width: `min(${size}px, ${size / 12}vw)`,
            height: `min(${size}px, ${size / 12}vw)`,
            opacity,
            transform: `rotate(${rotate}deg)`,
          }}
        />
      ))}
    </div>
  );
}
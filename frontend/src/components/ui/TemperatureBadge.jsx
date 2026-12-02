import { Thermometer } from "./Icons";

// Light badge for coolers, dark blue for freezers
export default function TemperatureBadge({ value, temperatureClass, className = "" }) {
  if (!value) return null;
  const colors = temperatureClass === "freezer" ? "bg-frost text-white" : "bg-white text-frost";
  return (
    <span className={`inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-xs font-semibold ${colors} ${className}`}>
      <Thermometer size={12} strokeWidth={2.2} />
      {value}
    </span>
  );
}
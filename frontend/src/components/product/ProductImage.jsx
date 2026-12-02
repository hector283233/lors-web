import { useEffect, useState } from "react";
import { FridgeIcon } from "../ui/Icons";

// Shows the photo, or a neutral placeholder until a photo is uploaded in the admin
export default function ProductImage({ src, alt = "", className = "", iconSize = 56 }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [src]);

  if (!src || failed) {
    return (
      <div className={`flex items-center justify-center bg-ice-panel text-line-strong ${className}`}>
        <FridgeIcon size={iconSize} strokeWidth={1.2} />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`bg-ice-panel object-contain ${className}`}
    />
  );
}
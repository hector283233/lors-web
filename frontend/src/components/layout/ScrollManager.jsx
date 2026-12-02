import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

// Scrolls to #sections (like /#contact) and to the top when the page changes
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const lastPath = useRef(pathname);

  useEffect(() => {
    const pageChanged = lastPath.current !== pathname;
    lastPath.current = pathname;

    if (hash) {
      // Wait a moment so the new page has rendered its sections
      const timer = setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
      }, 60);
      return () => clearTimeout(timer);
    }
    if (pageChanged) window.scrollTo(0, 0);
    return undefined;
  }, [pathname, hash, key]);

  return null;
}
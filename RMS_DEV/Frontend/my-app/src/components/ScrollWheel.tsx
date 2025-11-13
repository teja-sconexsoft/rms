import React, { useState, useEffect } from "react";
import "./../styles/ScrollWheel.css";
import AOS from "aos";
import "aos/dist/aos.css";

// ScrollWheel Component
const ScrollWheel: React.FC = () => {
  const [scrolling, setScrolling] = useState<boolean>(false);
  const [scrollPercent, setScrollPercent] = useState<number>(0);

  // Top offset (120px as specified)
  const topOffset: number = 20; // in pixels
  // Use 80vh for movement range
  const movementRange: number = 0.9; // 80% of viewport height

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    const handleScroll = () => {
      const scrollTop: number = window.scrollY;
      const docHeight: number = document.body.scrollHeight - window.innerHeight;
      const scrolled: number = docHeight > 0 ? scrollTop / docHeight : 0;

      setScrollPercent(scrolled);
      setScrolling(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setScrolling(false), 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timeout);
    };
  }, []);

  // Calculate vertical position within 80vh range
  const availableHeight: number = window.innerHeight * movementRange;
  const offsetFromTop: number = topOffset + scrollPercent * availableHeight;

  return (
    <div
      className={`scroll-wheel-container ${
        scrolling ? "scroll-wheel-visible" : "scroll-wheel-hidden"
      }`}
      style={{
        top: `${offsetFromTop}px`,
      }}
    >
      {/* <svg
        className={`scroll-wheel-icon ${scrolling ? "scroll-wheel-spin" : ""}`}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        style={{ color: "var(--accent)" }}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M12 3v2m0 14v2m-9-9h2m14 0h2M5 5l2 2m10 10l2 2M5 19l2-2M17 7l2-2M12 5a7 7 0 100 14 7 7 0 000-14z"
        />
      </svg> */}
      <svg
        className={`scroll-wheel-icon ${scrolling ? "scroll-wheel-spin" : ""}`}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        style={{ color: "var(--accent)" }}
      >
        <circle cx="32" cy="32" r="24" fill="var(--accent)" />
        <circle cx="32" cy="32" r="16" fill="#fff" />
        <circle cx="32" cy="32" r="8" fill="#f44336" />
      </svg>
    </div>
  );
};

export default ScrollWheel;

import React, { useEffect } from "react";
import "./MouseFollower.css";

const colors = ["#FF4500", "#FF8C00", "#FFD700", "#FFA500"];

const MouseFollower: React.FC = () => {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const particle = document.createElement("div");
      particle.className = "mouse-particle";
      particle.style.left = `${e.clientX}px`;
      particle.style.top = `${e.clientY}px`;
      const size = 10 + Math.random() * 10;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.backgroundColor =
        colors[Math.floor(Math.random() * colors.length)];

      document.body.appendChild(particle);

      setTimeout(() => {
        particle.remove();
      }, 1500);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return null; // inget som renderas i React
};

export default MouseFollower;

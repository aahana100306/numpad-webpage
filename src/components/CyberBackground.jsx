import { useEffect, useState } from "react";

export default function CyberBackground() {
  const [pos, setPos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const move = (e) => {
      setPos({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      {/* Mouse Spotlight */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: `radial-gradient(
            circle at ${pos.x}% ${pos.y}%,
            rgba(255,0,0,0.18) 0%,
            rgba(255,0,0,0.08) 15%,
            transparent 40%
          )`,
        }}
      />

      {/* Scanlines */}
      <div className="scanlines fixed inset-0 pointer-events-none z-0" />
    </>
  );
}
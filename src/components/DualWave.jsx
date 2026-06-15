import { useEffect, useRef } from "react";
import gsap from "gsap";

const items = [
  ["MULTI-LAYER", "PRODUCTIVITY"],
  ["MACRO ENGINE", "AUTOMATION"],
  ["ENCODER", "CONTROL"],
  ["PROFILES", "STORAGE"],
  ["FIRMWARE", "UPDATES"],
];

function DualWave() {
  const rowsRef = useRef([]);

  useEffect(() => {
    rowsRef.current.forEach((row, index) => {
      gsap.fromTo(
        row,
        {
          opacity: 0,
          y: 80,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: index * 0.15,
          ease: "power3.out",
        }
      );
    });
  }, []);

  return (
    <section
      className="
        relative
        py-40
        overflow-hidden
      "
    >
      <div className="max-w-7xl mx-auto px-10">

        <p
          className="
            text-red-500
            tracking-[0.35em]
            uppercase
            text-center
            mb-10
            font-terminal
          "
        >
          SYSTEM_MODULES
        </p>

        <h2
          className="
            font-cyber
            text-center
            text-6xl
            md:text-8xl
            uppercase
            mb-24
          "
        >
          Dual Wave Interface
        </h2>

        <div className="space-y-20">

          {items.map(([left, right], index) => (
            <div
              key={left}
              ref={(el) => (rowsRef.current[index] = el)}
              className="
                flex
                justify-between
                items-center
                text-4xl
                md:text-7xl
                font-cyber
                uppercase
                tracking-wide
              "
            >
              <span className="text-white">{left}</span>

              <span className="text-red-500">{right}</span>
            </div>
          ))}

        </div>

        <div
          className="
            mt-32
            border
            border-red-900
            rounded-xl
            overflow-hidden
            shadow-[0_0_80px_rgba(255,0,0,0.15)]
          "
        >
          <img
            src="/numpad.png.jpeg"
            alt="Configurator"
            className="w-full"
          />
        </div>

      </div>
    </section>
  );
}

export default DualWave;
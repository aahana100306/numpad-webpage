import { useEffect, useRef } from "react";
import gsap from "gsap";

function DualWaveSection({ top, bottom }) {
  const topRef = useRef();
  const bottomRef = useRef();

  useEffect(() => {
    gsap.to(topRef.current, {
      x: 30,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(bottomRef.current, {
      x: -30,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <section
      className="
      h-screen
      flex
      items-center
      justify-center
      overflow-hidden
      relative
    "
    >
      <div className="text-center">

        <div
          ref={topRef}
          className="
            font-cyber
            text-[8vw]
            uppercase
            text-white
            leading-none
          "
        >
          {top}
        </div>

        <div
          ref={bottomRef}
          className="
            font-cyber
            text-[8vw]
            uppercase
            text-red-600
            leading-none
            -mt-6
          "
        >
          {bottom}
        </div>

      </div>
    </section>
  );
}

export default DualWaveSection;
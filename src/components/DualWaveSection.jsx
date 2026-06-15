import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function DualWaveSection({ top, bottom }) {
  const sectionRef = useRef();
  const topRef = useRef();
  const bottomRef = useRef();

  useEffect(() => {

    gsap.fromTo(
      topRef.current,
      {
        x: -300,
        opacity: 0
      },
      {
        x: 0,
        opacity: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%"
        }
      }
    );

    gsap.fromTo(
      bottomRef.current,
      {
        x: 300,
        opacity: 0
      },
      {
        x: 0,
        opacity: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%"
        }
      }
    );

    gsap.to(topRef.current, {
      x: 60,
      repeat: -1,
      yoyo: true,
      duration: 4,
      ease: "sine.inOut"
    });

    gsap.to(bottomRef.current, {
      x: -60,
      repeat: -1,
      yoyo: true,
      duration: 4,
      ease: "sine.inOut"
    });

  }, []);

  return (
  <section
    ref={sectionRef}
    className="
      h-screen
      flex
      items-center
      justify-center
      overflow-hidden
      relative
    "
  >

    {/* Background Word */}

    <div
      className="
        absolute
        inset-0
        flex
        items-center
        justify-center
        text-[18vw]
        font-cyber
        text-white/5
        pointer-events-none
        select-none
      "
    >
      NUMPAD
    </div>

    {/* Main Content */}

    <div className="w-full px-16 relative z-10">

      <div
        ref={topRef}
        className="
          font-cyber
          text-[9vw]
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
          text-[9vw]
          uppercase
          text-red-600
          text-right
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
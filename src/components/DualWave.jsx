import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./DualWave.css";

gsap.registerPlugin(ScrollTrigger);

const sections = [
  {
    label: "FEATURE_01",
    title: (
  <>
    MULTI-LAYER
    <br />
    WORKFLOWS
  </>
),
    description:
      "Create multiple key layouts and instantly switch between task-specific configurations.",
    words: [
      "LAYERS",
      "PROFILES",
      "WORKFLOWS",
      "SWITCHING",
      "PRODUCTIVITY",
      "CUSTOMIZATION"
    ]
  },

  {
    label: "FEATURE_02",
    title: (
  <>
    MACRO
    <br />
    AUTOMATION
  </>
),
    description:
      "Assign complex sequences to a single key and automate repetitive actions.",
    words: [
      "MACROS",
      "SEQUENCES",
      "AUTOMATION",
      "HOTKEYS",
      "PRODUCTIVITY",
      "SHORTCUTS"
    ]
  },

  {
    label: "FEATURE_03",
    title: (
  <>
    ROTARY
    <br />
    ENCODER
  </>
),
    description:
      "Control volume, zoom, timeline scrubbing and application-specific actions.",
    words: [
      "VOLUME",
      "ZOOM",
      "SCRUB",
      "MEDIA",
      "CONTROL",
      "ROTATION"
    ]
  },

  {
    label: "FEATURE_04",
    title: (
  <>
    APPLICATION
    <br />
    PROFILES
  </>
),
    description:
      "Store dedicated layouts for Blender, VS Code, Photoshop and media software.",
    words: [
      "BLENDER",
      "VSCODE",
      "PHOTOSHOP",
      "SPOTIFY",
      "OBS",
      "PRESETS"
    ]
  },

  {
    label: "FEATURE_05",
    title: (
  <>
    REAL-TIME
    <br />
    CONFIGURATION
  </>
),
    description:
      "Apply changes instantly without reflashing firmware or restarting devices.",
    words: [
      "LIVE",
      "REALTIME",
      "CONFIG",
      "KEYMAPS",
      "UPDATE",
      "SYNC"
    ]
  },

  {
    label: "FEATURE_06",
    title: (
  <>
    FIRMWARE
    <br />
    MANAGEMENT
  </>
),
    description:
      "Backup, restore and update device firmware directly from the configurator.",
    words: [
      "BACKUP",
      "RESTORE",
      "FLASH",
      "DEVICE",
      "FIRMWARE",
      "MANAGEMENT"
    ]
  }
];

function FeatureSection({ feature }) {

  const sectionRef = useRef(null);
  const [activeWord, setActiveWord] = useState(0);

  useEffect(() => {

    const section = sectionRef.current;

    const title =
      section.querySelector(".feature-title");

    const desc =
      section.querySelector(".feature-description");

    const label =
      section.querySelector(".feature-label");

    gsap.fromTo(
      [label, title, desc],
      {
        opacity: 0,
        y: 80
      },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 70%"
        }
      }
    );

    const words =
      section.querySelectorAll(".spiral-word");

    words.forEach((word, i) => {

      gsap.to(word, {
        rotation: i % 2 ? 8 : -8,
        y: i % 2 ? -30 : 30,
        duration: 4 + i,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

    });

  }, []);

  useEffect(() => {

    const interval = setInterval(() => {

      setActiveWord(prev =>
        (prev + 1) % feature.words.length
      );

    }, 1800);

    return () => clearInterval(interval);

  }, [feature.words.length]);

  return (
    <section
      ref={sectionRef}
      className="feature-section"
    >

      <div className="feature-glow" />

      <div className="bg-word">
        NUMPAD
      </div>

      {/* Spiral Words */}

      <div
        className="
          absolute
          inset-0
          pointer-events-none
        "
      >

        {feature.words.map((word, i) => {

          const angle =
            ((Math.PI * 2) /
              feature.words.length) * i;

          const radius = 430;

          const x =
            Math.cos(angle) * radius;

          const y =
            Math.sin(angle) * radius;

          const active =
            activeWord === i;

          return (
            <div
              key={word}
              className={`
                spiral-word
                ${
                  active
                    ? "active"
                    : "inactive"
                }
              `}
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: `
                  translate(-50%,-50%)
                  scale(${active ? 1.35 : 1})
                `
              }}
            >
              {word}
            </div>
          );

        })}

      </div>

      {/* Main Content */}

      <div className="feature-center">

        <div className="feature-label">
          {feature.label}
        </div>

        <h2
          className="
            feature-title
            transition-all
            duration-500
          "
        >
          {feature.title}
        </h2>

        <p className="feature-description">

          {feature.description}

          <span
            className="
              block
              mt-8
              text-red-500
              uppercase
              tracking-[0.4em]
            "
          >
            {feature.words[activeWord]}
          </span>

        </p>

      </div>

    </section>
  );
}

export default function DualWave() {

  useEffect(() => {

    const progress = document.querySelector(
      ".scroll-progress"
    );

    gsap.to(progress, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        scrub: true,
        start: "top top",
        end: "bottom bottom"
      }
    });

  }, []);

  return (
    <div className="dualwave-page">

      <div className="dualwave-grid" />

      <div className="dualwave-vignette" />

      <div className="scroll-progress" />

      <div className="scroll-hint">
        Scroll To Explore
      </div>

      {sections.map((feature, index) => (
        <FeatureSection
          key={index}
          feature={feature}
          index={index}
        />
      ))}

    </div>
  );
}
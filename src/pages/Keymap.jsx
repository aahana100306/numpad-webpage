import { useState } from "react";

function Keymap() {
  const [layer, setLayer] = useState(0);
  const [selectedKey, setSelectedKey] = useState("Q");

  const layers = [
    {
      Q: "Copy",
      W: "Paste",
      E: "Undo",
      R: "Redo",

      A: "Cut",
      S: "Save",
      D: "Duplicate",
      F: "Find",

      Z: "Zoom In",
      X: "Zoom Out",
      C: "Comment",

      Encoder: "Volume Control"
    },

    {
      Q: "Blender",
      W: "Extrude",
      E: "Scale",
      R: "Rotate",

      A: "Grab",
      S: "Snap",
      D: "Delete",
      F: "Focus",

      Z: "Wireframe",
      X: "Solid View",
      C: "Camera",

      Encoder: "Viewport Zoom"
    },

    {
      Q: "Spotify",
      W: "Play / Pause",
      E: "Next Track",
      R: "Previous Track",

      A: "Mute",
      S: "Shuffle",
      D: "Repeat",
      F: "Favorite",

      Z: "Open Spotify",
      X: "Queue",
      C: "Device Switch",

      Encoder: "Media Control"
    }
  ];

  const current = layers[layer];

  const layout = [
    ["Q", "W", "E", "R"],
    ["A", "S", "D", "F"],
    ["Z", "X", "C"]
  ];

  return (
    <div className="min-h-screen bg-black text-white">

      <section className="max-w-7xl mx-auto px-10 py-24">

        <p className="text-red-500 tracking-[0.35em] uppercase text-center font-terminal">
          KEYMAP_EXPLORER
        </p>

        <h1 className="font-cyber text-center text-6xl md:text-8xl mt-6 uppercase">
          Interactive Configurator
        </h1>

        <p className="text-gray-400 text-center max-w-3xl mx-auto mt-8 text-lg">
          Explore how layers, macros and encoder controls transform
          the numpad into a powerful productivity device.
        </p>

        {/* Software Screenshot */}

        <div className="mt-20 border border-red-900 rounded-xl overflow-hidden shadow-[0_0_60px_rgba(255,0,0,0.15)]">
          <img
            src="/numpad.png.jpeg"
            alt="Configurator"
            className="w-full"
          />
        </div>

        {/* Layer Tabs */}

        <div className="flex justify-center gap-4 mt-20">

          {["Productivity", "3D Design", "Media"].map((name, index) => (

            <button
              key={index}
              onClick={() => setLayer(index)}
              className={`
                px-8
                py-4
                uppercase
                tracking-wider
                border
                transition

                ${
                  layer === index
                    ? "bg-red-600 border-red-500"
                    : "border-red-900 hover:border-red-500"
                }
              `}
            >
              {name}
            </button>

          ))}

        </div>

        {/* Encoder */}

        <div className="mt-20 flex justify-center">

          <div
            className="
              w-44
              h-44
              rounded-full
              border-4
              border-red-500
              flex
              items-center
              justify-center
              text-center
              hover:rotate-180
              transition-all
              duration-700
              shadow-[0_0_40px_rgba(255,0,0,0.2)]
            "
          >
            <div>

              <div className="font-cyber text-2xl text-red-500">
                ENCODER
              </div>

              <div className="text-gray-400 mt-3">
                {current.Encoder}
              </div>

            </div>

          </div>

        </div>

        {/* Keyboard Layout */}

        <div className="mt-20 flex flex-col items-center gap-6">

          {layout.map((row) => (

            <div
              key={row.join("")}
              className="flex gap-6"
            >

              {row.map((key) => (

                <button
                  key={key}
                  onClick={() => setSelectedKey(key)}
                  className={`
                    w-24
                    h-24
                    rounded-xl
                    border
                    transition-all
                    duration-300

                    ${
                      selectedKey === key
                        ? "border-red-500 shadow-[0_0_30px_rgba(255,0,0,0.3)]"
                        : "border-red-900 hover:border-red-500"
                    }
                  `}
                >

                  <span className="text-4xl font-bold text-red-500">
                    {key}
                  </span>

                </button>

              ))}

            </div>

          ))}

        </div>

        {/* Selected Key */}

        <div
          className="
            max-w-xl
            mx-auto
            mt-20
            border
            border-red-900
            rounded-xl
            p-10
            bg-black/40
          "
        >

          <p className="text-red-500 tracking-[0.3em] uppercase">
            Selected Key
          </p>

          <h2 className="font-cyber text-6xl mt-4">
            {selectedKey}
          </h2>

          <p className="text-2xl text-white mt-6">
            {current[selectedKey]}
          </p>

        </div>

        {/* Dual Wave Section */}

        <section className="mt-40">

          <p className="text-red-500 uppercase tracking-[0.35em] text-center mb-10">
            SYSTEM_MODULES
          </p>

          <h2 className="font-cyber text-center text-5xl md:text-7xl uppercase mb-24">
            Dual Wave Interface
          </h2>

          <div className="space-y-14">

            <div className="dual-wave-row flex justify-between text-4xl md:text-6xl font-cyber uppercase">
              <span>MULTI-LAYER</span>
              <span className="text-red-500">PRODUCTIVITY</span>
            </div>

            <div className="dual-wave-row flex justify-between text-4xl md:text-6xl font-cyber uppercase">
              <span>MACRO ENGINE</span>
              <span className="text-red-500">AUTOMATION</span>
            </div>

            <div className="dual-wave-row flex justify-between text-4xl md:text-6xl font-cyber uppercase">
              <span>ENCODER</span>
              <span className="text-red-500">CONTROL</span>
            </div>

            <div className="dual-wave-row flex justify-between text-4xl md:text-6xl font-cyber uppercase">
              <span>PROFILES</span>
              <span className="text-red-500">STORAGE</span>
            </div>

            <div className="dual-wave-row flex justify-between text-4xl md:text-6xl font-cyber uppercase">
              <span>FIRMWARE</span>
              <span className="text-red-500">UPDATES</span>
            </div>

          </div>

        </section>

        {/* Workflow */}

        <section className="mt-40">

          <p className="text-red-500 uppercase tracking-[0.35em] text-center">
            WORKFLOW
          </p>

          <h2 className="font-cyber text-center text-5xl md:text-7xl uppercase mt-6">
            Configuration Pipeline
          </h2>

          <div className="grid md:grid-cols-4 gap-6 mt-16">

            {[
              "Create Layout",
              "Assign Macros",
              "Save Profile",
              "Deploy To Device"
            ].map((step) => (

              <div
                key={step}
                className="
                  border
                  border-red-900
                  rounded-xl
                  p-8
                  text-center
                  hover:border-red-500
                  transition
                "
              >
                {step}
              </div>

            ))}

          </div>

        </section>

      </section>

    </div>
  );
}

export default Keymap;
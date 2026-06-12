function Overview() {
  return (
    <section id="overview" className="py-32 px-10">

      <div className="max-w-6xl mx-auto text-center">

        <p className="font-terminal text-red-500 uppercase tracking-[0.3em] mb-4">
          SYSTEM_OVERVIEW
        </p>

        <h2 className="font-terminal text-5xl font-black text-white uppercase">
          Hardware Meets Software
        </h2>

        <p className="font-terminal text-gray-400 mt-8 text-xl max-w-4xl mx-auto">
          The project combines a programmable
          physical numpad with a desktop
          configurator application that enables
          users to customize every key,
          create layers, assign macros,
          and manage device profiles.
        </p>

        <div className="grid md:grid-cols-3 gap-10 mt-20">

          <div
            className="
              border
              border-red-950
              bg-black
              p-8
              rounded-xl
            "
          >
            <h3 className="font-terminal text-red-500 text-5xl font-black">
              17
            </h3>

            <p className="font-terminal text-gray-400 mt-3 uppercase tracking-wider">
              Programmable Keys
            </p>
          </div>

          <div
            className="
              border
              border-red-950
              bg-black
              p-8
              rounded-xl
            "
          >
            <h3 className="font-terminal text-red-500 text-5xl font-black">
              5
            </h3>

            <p className="font-terminal text-gray-400 mt-3 uppercase tracking-wider">
              Layers
            </p>
          </div>

          <div
            className="
              border
              border-red-950
              bg-black
              p-8
              rounded-xl
            "
          >
            <h3 className="font-terminal text-red-500 text-5xl font-black">
              ∞
            </h3>

            <p className="font-terminal text-gray-400 mt-3 uppercase tracking-wider">
              Macro Possibilities
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Overview;
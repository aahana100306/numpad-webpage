function Hero() {
  return (
    <section
      className="
        min-h-screen
        flex
        items-center
        justify-center
        px-10
        pt-28
        relative
      "
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

        {/* LEFT SIDE */}
        <div>

          <div className="flex items-center gap-4 mb-8">

            <div className="w-10 h-[2px] bg-red-500" />

            <span
              className="
                font-terminal
                text-red-500
                uppercase
                tracking-[0.35em]
                text-sm
              "
            >
              PROJECT_V1.0 // INITIALIZED
            </span>

          </div>

          <h1
            className="
              font-cyber
              uppercase
              crt
              text-white
              leading-[0.9]
              tracking-tight
              text-5xl
              md:text-6xl
              lg:text-[4.5rem]
              relative
              cyber-title
            "
          >
            NUMPAD
            <br />
            CONTROLLER
          </h1>

          <p
            className="
              font-terminal
              text-gray-400
              mt-10
              text-xl
              max-w-xl
              leading-relaxed
            "
          >
            A programmable macro keypad featuring
            multi-layer support, encoder controls,
            custom profiles, firmware management
            and real-time software configuration.
          </p>

          <div className="flex gap-4 mt-12">

            <a
              href="#features"
              className="
                bg-red-600
                hover:bg-red-500
                text-white
                px-10
                py-4
                uppercase
                tracking-[0.25em]
                border
                border-red-500
                transition-all
                duration-300
                hover:shadow-[0_0_80px_rgba(255,0,0,0.35)]
                hover:scale-[1.02] transition duration-500
              "
            >
              Explore Features
            </a>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="relative">

          <div
            className="
              absolute
              inset-0
              bg-red-600
              blur-[220px]
              opacity-20
              rounded-full
            "
          />

          <img
            src="/numpad.png.jpeg"
            alt="Numpad Configurator"
            className="
              relative
              z-10
              rounded-xl
              border
              border-red-900
              shadow-[0_0_60px_rgba(255,0,0,0.15)]
            "
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;
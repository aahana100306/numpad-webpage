const features = [
  {
    title: "Multi-Layer Support",
    desc: "Switch between multiple key layouts."
  },
  {
    title: "Macro Programming",
    desc: "Assign complex actions to single keys."
  },
  {
    title: "Profile Management",
    desc: "Store different user configurations."
  },
  {
    title: "Encoder Controls",
    desc: "Rotary input support for custom actions."
  },
  {
    title: "Live Configuration",
    desc: "Instant updates from software."
  },
  {
    title: "Firmware Updates",
    desc: "Keep devices updated easily."
  }
];

function Features() {
  return (
    <section id="features" className="py-20 px-10">

      <div className="font-terminal max-w-7xl mx-auto">

        <div className="mb-16">

          <p className="font-terminal text-red-500 uppercase tracking-[0.3em] text-center mb-4">
            SYSTEM_MODULES
          </p>

          <h2 className="font-terminal text-5xl font-black text-center text-white uppercase">
            Features
          </h2>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((item) => (
            <div
              key={item.title}
              className="
                bg-black
                p-8
                border
                border-red-950
                rounded-xl
                transition-all
                duration-300
                hover:-translate-y-2
                hover:border-red-500
                hover:shadow-[0_0_40px_rgba(255,0,0,0.25)]
              "
            >

              <div className="w-12 h-[2px] bg-red-500 mb-6" />

              <h3 className="font-terminal text-white text-2xl font-bold uppercase">
                {item.title}
              </h3>

              <p className="font-terminal text-gray-400 mt-4 leading-relaxed">
                {item.desc}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Features;
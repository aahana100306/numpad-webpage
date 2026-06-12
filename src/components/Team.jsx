function Team() {
  const members = [
    {
      name: "Aahana Hajariwala",
      role: "Frontend Developer",
      image: "/aahana.jpeg"
    },
    {
      name: "Karthik Kumar",
      role: "Firmware Engineer",
      image: "/logo.webp"
    },
    {
      name: "Rohan Alex Basil",
      role: "Backend Developer",
      image: "/rohan.jpg"
    },
    {
      name: "Sparsh Tyagi",
      role: "Hardware Designer",
      image: "/sparsh.jpg"
    }
  ];

  return (
    <section id="team" className="py-24">

      <div className="font-terminal max-w-7xl mx-auto">

        <div className="mb-16">

          <p className="font-terminal text-red-500 uppercase tracking-[0.3em] text-center mb-4">
            DEVELOPMENT_TEAM
          </p>

          <h2 className="font-terminal text-5xl font-black text-center text-white uppercase">
            Team
          </h2>

        </div>

        <div className="flex flex-wrap justify-center gap-8">

          {members.map((member) => (
            <div
              key={member.name}
              className="
                w-72
                bg-black
                border
                border-red-950
                rounded-xl
                p-8
                text-center
                transition-all
                duration-300
                hover:-translate-y-2
                hover:border-red-500
                hover:shadow-[0_0_40px_rgba(255,0,0,0.25)]
              "
            >

              <img
                src={member.image}
                alt={member.name}
                className="
                  w-36
                  h-36
                  rounded-full
                  mx-auto
                  mb-6
                  object-cover
                  border-2
                  border-red-500
                "
              />

              <div className="w-12 h-[2px] bg-red-500 mx-auto mb-5" />

              <h3 className="font-terminal text-white text-xl font-bold">
                {member.name}
              </h3>

              <p className="font-terminal text-gray-400 mt-3 uppercase tracking-wider text-sm">
                {member.role}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Team;
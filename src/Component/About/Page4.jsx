const team = [
  {
    name: "Ahmed Al-Mansoori",
    role: "Head of Couture Care",
    desc: "20+ years in luxury garment care",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Layla Hassan",
    role: "Fabric Technology Expert",
    desc: "Fabric scientist and preservation expert",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Yousef Ibrahim",
    role: "Operations Director",
    desc: "Ensuring seamless service delivery",
    photo: "https://randomuser.me/api/portraits/men/75.jpg",
  },
];

export default function Team() {
  return (
    <section className="bg-white px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-4xl font-light text-neutral-900 sm:text-5xl">
          Meet Our Fabric Specialists
        </h2>
        <div className="mx-auto mt-6 h-px w-32 bg-neutral-300" />
        <p className="mx-auto mt-5 max-w-3xl text-center text-lg leading-8 text-neutral-800">
          Our team of garment care experts brings decades of combined experience
          in handling luxury fabrics
        </p>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {team.map((m) => (
            <div
              key={m.name}
              className="flex flex-col items-center rounded-2xl bg-[#f8f5f1] px-6 py-10 text-center"
            >
              <img
                src={m.photo}
                alt={m.name}
                className="h-[172px] w-[172px] rounded-full border-4 border-[#d4af37] object-cover"
              />
              <h3 className="mt-8 text-2xl font-semibold text-neutral-900">{m.name}</h3>
              <p className="mt-1 text-xl text-[#d4af37]">{m.role}</p>
              <p className="mt-6 text-base text-neutral-800">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
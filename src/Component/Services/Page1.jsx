import { useEffect, useState } from "react";

// Apni images yahan lagayein (e.g. "/images/hero1.jpg"). Khali chhodein to gradient dikhega.
const slides = [
  {
    image: "https://lundary.vercel.app/home/eco.jpg",
    gradient:
      "radial-gradient(ellipse at 75% 30%, #e9d7a8 0%, #b88a3e 25%, #5a3d1c 55%, #1c120a 100%)",
  },
  {
    image: "https://lundary.vercel.app/home/pCollection.jpg",
    gradient:
      "radial-gradient(ellipse at 30% 40%, #d9b873 0%, #8a5f2b 35%, #2a1b0f 100%)",
  },
  {
    image: "https://lundary.vercel.app/home/expert.jpg",
    gradient:
      "radial-gradient(ellipse at 70% 50%, #cfa65a 0%, #6b4723 40%, #1a1008 100%)",
  },
];

export default function AkoyaHero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="home"
      className="relative h-[590px] min-h-[500px] w-full overflow-hidden bg-[#1c120a] text-white"
    >
      {/* Background slides */}
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: s.image ? `url(${s.image})` : s.gradient,
          }}
        />
      ))}
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Hero content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <h1 className="text-5xl font-light tracking-wide sm:text-6xl lg:text-[88px] lg:leading-none">
          Premium Garment Care
        </h1>

        <div className="mt-10 flex items-center gap-6">
          <span className="hidden h-px w-24 bg-[#d4af37] sm:block" />
          <p className="text-lg tracking-[0.2em] text-[#d4af37] sm:text-3xl">
            Experience the Akoya difference
          </p>
          <span className="hidden h-px w-24 bg-[#d4af37] sm:block" />
        </div>

        <a
          href="#booking"
          className="mt-12 rounded-full bg-[#d4af37] px-6 py-2.5 text-base font-medium text-black shadow-lg sm:px-8 sm:py-3 sm:text-lg transition hover:bg-[#e2c050]"
        >
          Book a Collection
        </a>
      </div>

      {/* Slide dots + scroll arrow */}
      <div className="absolute inset-x-0 bottom-4 z-10 flex flex-col items-center gap-1">
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={`Slide ${i + 1}`}
              onClick={() => setActive(i)}
              className={`h-4 rounded-full transition-all ${
                i === active ? "w-9 bg-[#d4af37]" : "w-4 bg-white/50"
              }`}
            />
          ))}
        </div>
        <a href="#services" aria-label="Scroll down" className="animate-bounce">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6">
            <path d="M12 4v16m0 0l-6-6m6 6l6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  );
}
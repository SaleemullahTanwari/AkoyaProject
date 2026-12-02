import { useEffect, useState } from 'react'

// Apni images ke path yahan lagayein (e.g. "/images/contact1.jpg")
const heroSlides = [
  'https://lundary.vercel.app/home/pCollection.jpg',
  'https://lundary.vercel.app/home/platinumCare.jpg',
  'https://lundary.vercel.app/home/eco.jpg',
]

export default function ContactHero() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % heroSlides.length), 5000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="relative flex h-[70vh] min-h-[480px] w-full items-center justify-center overflow-hidden bg-[#1c1c1c] lg:h-[570px]">
      {/* Background slides */}
      {heroSlides.map((src, i) => (
        <div
          key={src}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            i === active ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url(${src})` }}
        />
      ))}
      <div className="absolute inset-0 bg-black/55" />

      {/* Content */}
      <div className="relative z-10 px-4 text-center">
        <h1 className="text-4xl font-light tracking-wide text-white sm:text-6xl lg:text-[62px] lg:leading-none">
          Contact Akoya Laundry
        </h1>
        <p className="mt-6 text-base text-[#d4af37] sm:text-xl lg:text-[23px]">
          Luxury laundry services tailored to your needs in Doha, Qatar
        </p>
        <div className="mx-auto mt-10 h-px w-48 bg-white/50" />
      </div>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2.5">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            aria-label={`Slide ${i + 1}`}
            onClick={() => setActive(i)}
            className={`h-4 w-4 rounded-full transition-colors ${
              i === active ? 'bg-[#d4af37]' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
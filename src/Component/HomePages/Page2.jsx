

import { Link } from 'react-router-dom'
import { FiChevronRight, FiArrowRight } from 'react-icons/fi'

// Images: pehli image online link hai, baaqi 2 aap public/home/ folder mein rakhein
const collections = [
  {
    icon: '✨',
    title: 'The Platinum Care',
    text: 'Our highest tier service for your most precious garments. Hand-washed, steamed, and wrapped in protective tissue.',
    image: 'https://lundary.vercel.app/home/platinumCare.jpg',
  },
  {
    icon: '👔',
    title: 'Executive Collection',
    text: 'Precision care for business attire. Perfect creases, stain removal, and fabric revitalization for your professional image.',
    image: 'https://lundary.vercel.app/home/eco.jpg',
  },
  {
    icon: '🧵',
    title: 'Couture Preservation',
    text: 'Specialized care for designer pieces and delicate fabrics. Museum-quality cleaning to maintain texture and color integrity.',
    image: 'https://lundary.vercel.app/home/pressing.jpg',
  },
]

const Page2 = () => {
  return (
    <section className="bg-[#FAF8F5] px-3 py-9 lg:px-8 has-[450px] bg-[#F9F6F6]" >
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-2xl font-light text-neutral-900 md:text-4xl">Signature Lines</h2>

        <div className="mt-3 flex items-center justify-center gap-5">
          <span className="hidden h-px w-20 bg-neutral-400 sm:block" />
          <p className="text-1xl font-bold uppercase tracking-[0.2em] text-[#C9A82F] md:text-1xl">
            The Akoya Collection
          </p>
          <span className="hidden h-px w-20 bg-neutral-400 sm:block" />
        </div>
      </div>

      {/* Cards */}
      <div className="mx-auto mt-8 grid max-w-[1100px] gap-8 md:grid-cols-3">
        {collections.map((item) => (
          <article
            key={item.title}
            className="group relative h-[300px] overflow-hidden rounded-2xl shadow-lg transition-transform duration-300 hover:-translate-y-3"
          >
            {/* Image + dark overlay */}
            <img
              src={item.image}
              alt={item.title}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/10" />

            {/* Content */}
            <div className="relative flex h-full flex-col justify-end p-5 text-white">
              <div className="mb-2 flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#D4B13C] text-2xl">
                {item.icon}
              </div>

              <h3 className="text-2xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/90">{item.text}</p>

              <Link
                to="/services"
                className="mt-3 flex w-fit items-center gap-1 rounded-full bg-[#D4B13C] px-4 py-1.5 text-sm font-medium text-black transition hover:bg-[#e8c54e] sm:px-5 sm:py-2 sm:text-base"
              >
                Discover
                <FiChevronRight />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* View all */}
      <div className="mt-12 text-center">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 rounded-full border border-neutral-900 px-5 py-2.5 text-sm text-neutral-900 sm:px-8 sm:py-3 sm:text-base transition hover:bg-neutral-900 hover:text-white"
        >
          View All Collections
          <FiArrowRight />
        </Link>
      </div>
    </section>
  )
}

export default Page2
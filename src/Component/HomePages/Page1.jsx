
// import { useEffect, useState } from 'react'
// import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
// import { Link } from 'react-router-dom';

// const slides = [
//   {
//     title: 'Premium Garment Care',
//     subtitle: 'Expert cleaning for your most delicate fabrics',
//     button: 'Schedule Pickup',
//     picture: 'https://lundary.vercel.app/home/platinumCare.jpg',
//   },
//   {
//     title: 'Luxury Laundry Services',
//     subtitle: 'Exceptional care for your everyday essentials',
//     button: 'Book Your Service',
//     picture: 'https://lundary.vercel.app/home/eco.jpg',
//   },
//   {
//     title: 'Freshness You Can Feel',
//     subtitle: 'Professional cleaning with premium quality',
//     button: 'Schedule Pickup',
//     picture: 'https://lundary.vercel.app/home/pressing.jpg',
//   },
// ]

// const Page1 = () => {
//   const [activeSlide, setActiveSlide] = useState(0)

//   const nextSlide = () => setActiveSlide((prev) => (prev + 1) % slides.length)
//   const prevSlide = () => setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)

//   // Saari images pehle se load kar lo
//   useEffect(() => {
//     slides.forEach((s) => {
//       const img = new Image()
//       img.src = s.picture
//     })
//   }, [])

//   // Auto slide: har 5 second baad agli slide
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setActiveSlide((prev) => (prev + 1) % slides.length)
//     }, 5000)

//     return () => clearInterval(timer)
//   }, [activeSlide])

//   return (
//     <section className="relative h-[90vh] min-h-[600px] w-full overflow-hidden bg-neutral-900">
//       {slides.map((slide, index) => {
//         const isActive = index === activeSlide

//         return (
//           <div
//             key={slide.title}
//             className={
//               isActive
//                 ? 'absolute inset-0 z-10 opacity-100 transition-opacity duration-1000 ease-in-out'
//                 : // purani slide 1 second tak poori dikhti rahe, phir hide ho
//                   'pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity delay-1000 duration-0'
//             }
//           >
//             {/* Background image */}
//             <div
//               className="absolute inset-0 bg-cover bg-center bg-no-repeat"
//               style={{
//                 backgroundImage: `linear-gradient(rgba(20,15,10,0.4), rgba(20,15,10,0.4)), url("${slide.picture}")`,
//               }}
//             />

//             {/* Hero Content */}
//             <div className="relative flex h-full items-center px-6 lg:px-36">
//               <div className="text-white">
//                 <h1 className="text-3xl font-light leading-tight md:text-5xl lg:text-5xl">
//                   {slide.title}
//                 </h1>

//                 <p className="mt-4 text-xl text-[#D4B13C] md:text-2xl lg:text-4xl">
//                   {slide.subtitle}
//                 </p>

//                 <button className="mt-8 rounded-full bg-[#D4B13C] px-5 py-2.5 text-base font-medium text-black transition hover:bg-[#e8c54e] sm:px-8 sm:py-3 sm:text-lg">
//                   {slide.button}
//                 </button>
//               </div>
//             </div>
//           </div>
//         )
//       })}

//       {/* Previous Button */}
//       <button
//         onClick={prevSlide}
//         aria-label="Previous slide"
//         className="absolute left-2 top-1/2 z-20 flex h-9 w-9 sm:left-6 sm:h-12 sm:w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-[#D4B13C] transition hover:bg-black/80"
//       >
//         <FiChevronLeft size={28} className="h-5 w-5 sm:h-7 sm:w-7" />
//       </button>

//       {/* Next Button */}
//       <button
//         onClick={nextSlide}
//         aria-label="Next slide"
//         className="absolute right-2 top-1/2 z-20 flex h-9 w-9 sm:right-6 sm:h-12 sm:w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-[#D4B13C] transition hover:bg-black/80"
//       >
//         <FiChevronRight size={28} className="h-5 w-5 sm:h-7 sm:w-7" />
//       </button>

//       {/* Slider Dots */}
//       <div className="absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">
//         {slides.map((item, index) => (
//           <button
//             key={index}
//             onClick={() => setActiveSlide(index)}
//             aria-label={`Go to slide ${index + 1}`}
//             className={`h-3 rounded-full transition-all duration-300 ${
//               activeSlide === index ? 'w-8 bg-[#D4B13C]' : 'w-3 bg-white/70 hover:bg-white'
//             }`}
//           />
//         ))}
//       </div>
//     </section>
//   )
// }

// export default Page1





import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

const slides = [
  {
    title: 'Premium Garment Care',
    subtitle: 'Expert cleaning for your most delicate fabrics',
    button: 'Schedule Pickup',
    picture: 'https://lundary.vercel.app/home/platinumCare.jpg',
  },
  {
    title: 'Luxury Laundry Services',
    subtitle: 'Exceptional care for your everyday essentials',
    button: 'Book Your Service',
    picture: 'https://lundary.vercel.app/home/eco.jpg',
  },
  {
    title: 'Freshness You Can Feel',
    subtitle: 'Professional cleaning with premium quality',
    button: 'Schedule Pickup',
    picture: 'https://lundary.vercel.app/home/pressing.jpg',
  },
]

const Page1 = () => {
  const [activeSlide, setActiveSlide] = useState(0)

  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % slides.length)
  const prevSlide = () => setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)

  // Saari images pehle se load kar lo
  useEffect(() => {
    slides.forEach((s) => {
      const img = new Image()
      img.src = s.picture
    })
  }, [])

  // Auto slide: har 5 second baad agli slide
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [activeSlide])

  return (
    <section className="relative h-[90vh] min-h-[600px] w-full overflow-hidden bg-neutral-900">
      {slides.map((slide, index) => {
        const isActive = index === activeSlide

        return (
          <div
            key={slide.title}
            className={
              isActive
                ? 'absolute inset-0 z-10 opacity-100 transition-opacity duration-1000 ease-in-out'
                : // purani slide 1 second tak poori dikhti rahe, phir hide ho
                  'pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity delay-1000 duration-0'
            }
          >
            {/* Background image */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `linear-gradient(rgba(20,15,10,0.4), rgba(20,15,10,0.4)), url("${slide.picture}")`,
              }}
            />

            {/* Hero Content */}
            <div className="relative flex h-full items-center px-6 lg:px-36">
              <div className="text-white">
                <h1 className="text-3xl font-light leading-tight md:text-5xl lg:text-5xl">
                  {slide.title}
                </h1>

                <p className="mt-4 text-xl text-[#D4B13C] md:text-2xl lg:text-4xl">
                  {slide.subtitle}
                </p>

                {/* Button ab /book-now page par le jata hai */}
                <Link
                  to="/book-now"
                  className="mt-8 inline-block rounded-full bg-[#D4B13C] px-5 py-2.5 text-base font-medium text-black transition hover:bg-[#e8c54e] sm:px-8 sm:py-3 sm:text-lg"
                >
                  {slide.button}
                </Link>
              </div>
            </div>
          </div>
        )
      })}

      {/* Previous Button */}
      <button
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-2 top-1/2 z-20 flex h-9 w-9 sm:left-6 sm:h-12 sm:w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-[#D4B13C] transition hover:bg-black/80"
      >
        <FiChevronLeft size={28} className="h-5 w-5 sm:h-7 sm:w-7" />
      </button>

      {/* Next Button */}
      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-2 top-1/2 z-20 flex h-9 w-9 sm:right-6 sm:h-12 sm:w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-[#D4B13C] transition hover:bg-black/80"
      >
        <FiChevronRight size={28} className="h-5 w-5 sm:h-7 sm:w-7" />
      </button>

      {/* Slider Dots */}
      <div className="absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">
        {slides.map((item, index) => (
          <button
            key={index}
            onClick={() => setActiveSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-3 rounded-full transition-all duration-300 ${
              activeSlide === index ? 'w-8 bg-[#D4B13C]' : 'w-3 bg-white/70 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  )
}

export default Page1

// import { useNavigate } from 'react-router-dom'

// const fragrances = [
//   {
//     name: 'Maknoun',
//     text: 'A luxurious fragrance that embodies the charm of a confident man. A refined blend of fresh fruits, elegant florals, and a warm base of musk and amber, leaving an unforgettable signature.',
//     price: '7 QAR',
//     image: 'https://lundary.vercel.app/home/maknoun.jpg',
//   },
//   {
//     name: 'Mad',
//     text: 'A powerful masculine fragrance that radiates prestige and luxury. Its unique composition blends saffron, jasmine, and incense, with a leathery amber base for a timeless presence.',
//     price: '7 QAR',
//     image: 'https://lundary.vercel.app/home/mad.jpg',
//   },
//   {
//     name: 'Lulwa',
//     text: 'The fragrance of radiant femininity, combining modern freshness with timeless elegance. A stunning blend of bergamot, ginger, and patchouli with a soft musky touch, leaving a memorable sparkle.',
//     price: '7 QAR',
//     image: 'https://lundary.vercel.app/home/lulwa.jpg',
//   },
//   {
//     name: 'Sadf',
//     text: 'A refreshing fragrance for both men and women, featuring bright citrus notes, warm ginger, and ambergris for an elegant and long-lasting touch.',
//     price: '7 QAR',
//     image: 'https://lundary.vercel.app/home/sadf.jpg',
//   },
// ]

// // Route of your booking page (same as in your <Route path="...">)
// const BOOKING_ROUTE = '/book-now'

// const Page4 = () => {
//   const navigate = useNavigate()

//   const goToBooking = () => {
//     navigate(BOOKING_ROUTE)
//     window.scrollTo({ top: 0, behavior: 'smooth' })
//   }

//   return (
//     <section className="bg-gray-100 px-6 py-9 lg:px-8">
//       {/* Heading */}
//       <div className="text-center">
//         <h2 className="text-3xl font-bold text-slate-900 md:text-5xl">Akoya Signature Fragrances</h2>
//         <p className="mt-3 text-lg text-slate-600 md:text-xl">
//           Premium scents crafted to elevate your laundry experience
//         </p>
//       </div>

//       {/* Cards */}
//       <div className="mx-auto mt-12 grid max-w-[1500px] gap-6 sm:grid-cols-2 lg:grid-cols-4">
//         {fragrances.map((item) => (
//           <article
//             key={item.name}
//             className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg transition-transform duration-300 hover:-translate-y-3"
//           >
//             <img src={item.image} alt={item.name} className="h-[200px] w-full object-cover" />

//             <div className="flex flex-1 flex-col p-3">
//               <h3 className="text-2xl font-medium text-slate-900">{item.name}</h3>
//               <p className="mt-2 text-[13px] leading-relaxed text-slate-500">{item.text}</p>

//               <div className="mt-auto flex items-center justify-between pt-3">
//                 <span className="text-xl font-bold text-[#D4AF37]">{item.price}</span>
//                 <button
//                   type="button"
//                   onClick={goToBooking}
//                   className="rounded-full bg-[#D4AF37] px-4 py-1 text-sm font-medium text-white sm:px-5 sm:py-1.5 sm:text-base transition hover:bg-[#c29b2c]"
//                 >
//                   Add
//                 </button>
//               </div>
//             </div>
//           </article>
//         ))}
//       </div>
//     </section>
//   )
// }

// export default Page4





import { useNavigate } from 'react-router-dom'

const fragrances = [
  {
    name: 'Maknoun',
    text: 'A luxurious fragrance that embodies the charm of a confident man. A refined blend of fresh fruits, elegant florals, and a warm base of musk and amber, leaving an unforgettable signature.',
    price: '7 QAR',
    image: 'https://lundary.vercel.app/home/maknoun.jpg',
  },
  {
    name: 'Mad',
    text: 'A powerful masculine fragrance that radiates prestige and luxury. Its unique composition blends saffron, jasmine, and incense, with a leathery amber base for a timeless presence.',
    price: '7 QAR',
    image: 'https://lundary.vercel.app/home/mad.jpg',
  },
  {
    name: 'Lulwa',
    text: 'The fragrance of radiant femininity, combining modern freshness with timeless elegance. A stunning blend of bergamot, ginger, and patchouli with a soft musky touch, leaving a memorable sparkle.',
    price: '7 QAR',
    image: 'https://lundary.vercel.app/home/lulwa.jpg',
  },
  {
    name: 'Sadf',
    text: 'A refreshing fragrance for both men and women, featuring bright citrus notes, warm ginger, and ambergris for an elegant and long-lasting touch.',
    price: '7 QAR',
    image: 'https://lundary.vercel.app/home/sadf.jpg',
  },
]

// Route of your booking page (same as in your <Route path="...">)
const BOOKING_ROUTE = '/book-now'

const Page4 = () => {
  const navigate = useNavigate()

  const goToBooking = () => {
    navigate(BOOKING_ROUTE)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section className="bg-gray-100 px-6 py-9 lg:px-8">
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-900 md:text-5xl">Akoya Signature Fragrances</h2>
        <p className="mt-3 text-lg text-slate-600 md:text-xl">
          Premium scents crafted to elevate your laundry experience
        </p>
      </div>

      {/* Cards */}
      <div className="mx-auto mt-12 grid max-w-[1500px] gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {fragrances.map((item) => (
          <article
            key={item.name}
            className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg transition-transform duration-300 hover:-translate-y-3"
          >
            <img src={item.image} alt={item.name} className="h-[200px] w-full object-cover" />

            <div className="flex flex-1 flex-col p-3">
              <h3 className="text-2xl font-medium text-slate-900">{item.name}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-500">{item.text}</p>

              <div className="mt-auto flex items-center justify-between pt-3">
                <span className="text-xl font-bold text-[#D4AF37]">{item.price}</span>
                <button
                  type="button"
                  onClick={goToBooking}
                  className="rounded-full bg-[#D4AF37] px-4 py-1 text-sm font-medium text-white sm:px-5 sm:py-1.5 sm:text-base transition hover:bg-[#c29b2c]"
                >
                  Add
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Page4
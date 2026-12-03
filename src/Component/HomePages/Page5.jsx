


// import { useState } from 'react'
// import { Link } from 'react-router-dom'
// import { FiCheck, FiShoppingBag } from 'react-icons/fi'


// const IMAGE_PLASTIC = 'https://lundary.vercel.app/suit-plastic.jpeg'
// const IMAGE_FABRIC = 'https://lundary.vercel.app/home/package.jpg'
// const IMAGE_BOX = 'https://lundary.vercel.app/home/BOX.jpeg'

// // Route of your booking page (same path as in your <Route path="...">)
// const BOOKING_ROUTE = '/book'

// const options = [
//   {
//     id: 'plastic',
//     title: 'Plastic Wrap',
//     desc: 'Crystal-clear protective wrapping with our embossed gold seal for discreet luxury.',
//     badge: 'Included',
//     image: IMAGE_PLASTIC,
//     features: [
//       'Medical-grade transparency',
//       'Anti-static interior',
//       'Recyclable material',
//       'Tamper-evident closure',
//     ],
//   },
//   {
//     id: 'fabric',
//     title: 'Luxury Fabric Wrap',
//     desc: 'Cashmere-lined protective casing with magnetic closure and monogram option.',
//     badge: '+10 QAR',
//     image: IMAGE_FABRIC,
//     features: ['Italian wool exterior', 'Silk-lined interior', 'Magnetic seal', 'Reusable design'],
//   },
//   {
//     id: 'box',
//     title: 'Premium Gift Box',
//     desc: 'Handcrafted wooden presentation case with velvet interior and scent capsule.',
//     badge: '+4 QAR',
//     image: IMAGE_BOX,
//     features: [
//       'Sandalwood construction',
//       'French velvet lining',
//       'Integrated scent capsule',
//       'Heirloom quality',
//     ],
//   },
// ]

// export default function Packaging() {
//   const [selected, setSelected] = useState('fabric')

//   return (
//     <section className="bg-[#f8f6f3] px-4 py-14 sm:px-8">
//       {/* Heading */}
//       <div className="text-center">
//         <h2 className="text-3xl font-light text-neutral-900 sm:text-4xl">The Final Touch</h2>
//         <div className="mt-3 flex items-center justify-center gap-4">
//           <span className="h-px w-9 bg-neutral-300" />
//           <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#d4af37]">
//             Packaging Options
//           </p>
//           <span className="h-px w-9 bg-neutral-300" />
//         </div>
//       </div>

//       {/* Cards */}
//       <div className="mx-auto mt-14 grid max-w-[1400px] grid-cols-1 items-start gap-8 sm:grid-cols-2 lg:grid-cols-3">
//         {options.map((o) => {
//           const isSelected = selected === o.id
//           return (
//             <button
//               key={o.id}
//               type="button"
//               onClick={() => setSelected(o.id)}
//               className={`group relative mx-auto block w-full max-w-[440px] rounded-[28px] border-4 bg-white text-left transition-all duration-300 ${
//                 isSelected
//                   ? 'border-[#d4af37] shadow-[0_14px_32px_rgba(0,0,0,0.2)]'
//                   : 'border-transparent shadow-[0_6px_20px_rgba(0,0,0,0.1)] hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(0,0,0,0.18)]'
//               }`}
//             >
//               {/* Selected ribbon */}
//               {isSelected && (
//                 <span className="pointer-events-none absolute -right-[38px] top-[22px] z-20 w-[150px] rotate-45 bg-[#d4af37] py-1 text-center font-serif text-[11px] font-bold uppercase tracking-wider text-white shadow-md">
//                   Selected
//                 </span>
//               )}

//               {/* Image area: gradient background + full width image */}
//               <div className="relative h-[300px] w-full overflow-hidden sm:h-[423px] rounded-t-[22px] bg-gradient-to-b from-white via-[#d9d9d9] to-[#7f7f7f]">
//                 <img
//                   src={o.image}
//                   alt={o.title}
//                   loading="lazy"
//                   className="h-full w-full object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-110"
//                 />
//                 <span
//                   className={`absolute bottom-3 left-3 rounded-full px-3.5 py-1.5 text-sm font-bold sm:bottom-4 sm:left-4 sm:px-5 sm:py-2.5 sm:text-[15px] ${
//                     isSelected || o.badge === 'Included'
//                       ? 'bg-[#1c1c1c] text-[#d4af37]'
//                       : 'bg-[#d4af37] text-neutral-900'
//                   }`}
//                 >
//                   {o.badge}
//                 </span>
//               </div>

//               {/* Body */}
//               <div className="px-5 pb-5 pt-5 sm:px-7 sm:pb-7 sm:pt-6">
//                 <h3 className="text-[22px] font-medium text-neutral-900">{o.title}</h3>
//                 <p className="mt-3 text-base leading-7 text-neutral-700">{o.desc}</p>

//                 <ul className="mt-5 space-y-3">
//                   {o.features.map((f) => (
//                     <li key={f} className="flex items-center gap-3.5 text-base text-neutral-800">
//                       <FiCheck className="shrink-0 text-[#d4af37]" size={16} />
//                       {f}
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             </button>
//           )
//         })}
//       </div>

//       {/* Button */}
//       <div className="mt-12 text-center">
//         <Link
//           to={BOOKING_ROUTE}
//           onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
//           className="inline-flex items-center gap-3 rounded-full bg-[#1c1c1c] px-6 py-3 text-sm font-bold text-white sm:px-8 sm:py-3.5 transition-all duration-300 hover:scale-105 hover:bg-[#d4af37] hover:text-black"
//         >
//           Book Your Order
//           <FiShoppingBag size={16} />
//         </Link>
//       </div>
//     </section>
//   )
// }




import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiCheck, FiShoppingBag } from 'react-icons/fi'


const IMAGE_PLASTIC = 'https://lundary.vercel.app/suit-plastic.jpeg'
const IMAGE_FABRIC = 'https://lundary.vercel.app/home/package.jpg'
const IMAGE_BOX = 'https://lundary.vercel.app/home/BOX.jpeg'

// Route of your booking page (same path as in your <Route path="...">)
const BOOKING_ROUTE = '/book-now'

const options = [
  {
    id: 'plastic',
    title: 'Plastic Wrap',
    desc: 'Crystal-clear protective wrapping with our embossed gold seal for discreet luxury.',
    badge: 'Included',
    image: IMAGE_PLASTIC,
    features: [
      'Medical-grade transparency',
      'Anti-static interior',
      'Recyclable material',
      'Tamper-evident closure',
    ],
  },
  {
    id: 'fabric',
    title: 'Luxury Fabric Wrap',
    desc: 'Cashmere-lined protective casing with magnetic closure and monogram option.',
    badge: '+10 QAR',
    image: IMAGE_FABRIC,
    features: ['Italian wool exterior', 'Silk-lined interior', 'Magnetic seal', 'Reusable design'],
  },
  {
    id: 'box',
    title: 'Premium Gift Box',
    desc: 'Handcrafted wooden presentation case with velvet interior and scent capsule.',
    badge: '+4 QAR',
    image: IMAGE_BOX,
    features: [
      'Sandalwood construction',
      'French velvet lining',
      'Integrated scent capsule',
      'Heirloom quality',
    ],
  },
]

export default function Packaging() {
  const [selected, setSelected] = useState('fabric')

  return (
    <section className="bg-[#f8f6f3] px-4 py-8 sm:px-8">
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-3xl font-light text-neutral-900 sm:text-4xl">The Final Touch</h2>
        <div className="mt-3 flex items-center justify-center gap-4">
          <span className="h-px w-9 bg-neutral-300" />
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#d4af37]">
            Packaging Options
          </p>
          <span className="h-px w-9 bg-neutral-300" />
        </div>
      </div>

      {/* Cards */}
      <div className="mx-auto mt-10 grid max-w-[1400px] grid-cols-1 items-start gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {options.map((o) => {
          const isSelected = selected === o.id
          return (
            <button
              key={o.id}
              type="button"
              onClick={() => setSelected(o.id)}
              className={`group relative mx-auto block w-full max-w-[440px] rounded-[28px] border-4 bg-white text-left transition-all duration-300 ${
                isSelected
                  ? 'border-[#d4af37] shadow-[0_14px_32px_rgba(0,0,0,0.2)]'
                  : 'border-transparent shadow-[0_6px_20px_rgba(0,0,0,0.1)] hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(0,0,0,0.18)]'
              }`}
            >
              {/* Selected ribbon */}
              {isSelected && (
                <span className="pointer-events-none absolute -right-[38px] top-[22px] z-20 w-[150px] rotate-45 bg-[#d4af37] py-1 text-center font-serif text-[11px] font-bold uppercase tracking-wider text-white shadow-md">
                  Selected
                </span>
              )}

              {/* Image area: gradient background + full width image */}
              <div className="relative h-[300px] w-full overflow-hidden sm:h-[423px] rounded-t-[22px] bg-gradient-to-b from-white via-[#d9d9d9] to-[#7f7f7f]">
                <img
                  src={o.image}
                  alt={o.title}
                  loading="lazy"
                  className="h-full w-full object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-110"
                />
                <span
                  className={`absolute bottom-3 left-3 rounded-full px-3.5 py-1.5 text-sm font-bold sm:bottom-4 sm:left-4 sm:px-5 sm:py-2.5 sm:text-[15px] ${
                    isSelected || o.badge === 'Included'
                      ? 'bg-[#1c1c1c] text-[#d4af37]'
                      : 'bg-[#d4af37] text-neutral-900'
                  }`}
                >
                  {o.badge}
                </span>
              </div>

              {/* Body */}
              <div className="px-5 pb-5 pt-5 sm:px-7 sm:pb-7 sm:pt-6">
                <h3 className="text-[22px] font-medium text-neutral-900">{o.title}</h3>
                <p className="mt-3 text-base leading-7 text-neutral-700">{o.desc}</p>

                <ul className="mt-5 space-y-3">
                  {o.features.map((f) => (
                    <li key={f} className="flex items-center gap-3.5 text-base text-neutral-800">
                      <FiCheck className="shrink-0 text-[#d4af37]" size={16} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </button>
          )
        })}
      </div>

      {/* Button */}
      <div className="mt-12 text-center">
        <Link
          to={BOOKING_ROUTE}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-3 rounded-full bg-[#1c1c1c] px-6 py-3 text-sm font-bold text-white sm:px-8 sm:py-3.5 transition-all duration-300 hover:scale-105 hover:bg-[#d4af37] hover:text-black"
        >
          Book Your Order
          <FiShoppingBag size={16} />
        </Link>
      </div>
    </section>
  )
}
// import { useState } from 'react'
// import { Link } from 'react-router-dom'
// const options = [
//   {
//     id: 'standard',
//     icon: '🧼',
//     title: 'Standard Wash',
//     text: 'Our signature 48-hour service with gentle cleaning, eco-friendly detergents, and basic folding.',
//     price: 'From 50 QAR',
//   },
//   {
//     id: 'express',
//     icon: '⚡',
//     title: 'Express Wash',
//     text: 'Need it fast? Get 24-hour turnaround, priority processing, and premium care.',
//     price: 'From 80 QAR',
//   },
// ]

// const Page3 = () => {
//   const [selected, setSelected] = useState('standard')

//   return (
//     <section className="bg-white px-5 py-9 lg:px-8">
//       {/* Heading */}
//       <div className="text-center">
//         <h2 className="text-3xl font-bold text-neutral-900 md:text-5xl">
//           How Would You Like It Washed?
//         </h2>
//         <p className="mt-4 text-lg font-semibold uppercase tracking-wide text-[#D4AF37]">
//           Choose Your Experience
//         </p>
//       </div>

//       {/* Cards */}
//       <div className="mx-auto mt-10 grid max-w-[1050px] gap-8 md:grid-cols-2">
//         {options.map((item) => (
//           <button
//             key={item.id}
//             type="button"
//             onClick={() => setSelected(item.id)}
//             className={`rounded-3xl bg-[#F5E0DA] p-6 text-left sm:p-10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.18)] ${
//               selected === item.id ? 'shadow-lg' : 'shadow-none'
//             }`}
//           >
//             <div className="text-4xl">{item.icon}</div>
//             <h3 className="mt-3 text-2xl font-bold text-neutral-900">{item.title}</h3>
//             <p className="mt-2 text-base leading-relaxed text-neutral-700">{item.text}</p>
//             <p className="mt-4 text-lg font-semibold text-[#D4AF37]">{item.price}</p>
//           </button>
//         ))}
//       </div>

//       {/* Continue */}
//       <div className="mt-12 text-center">
//         <Link
//           to="/Services"
//           className="inline-block rounded-full bg-[#D4AF37] px-5 py-2.5 text-sm font-medium text-neutral-900 shadow-md sm:px-7 sm:py-3 sm:text-base transition-all duration-300 hover:scale-105 hover:bg-[#e0bd4a] hover:shadow-lg"
//         >
//           Continue to Garment Selection
//         </Link>
//       </div>
//     </section>
//   )
// }

// export default Page3





import { useState } from 'react'
import { Link } from 'react-router-dom'
const options = [
  {
    id: 'standard',
    icon: '🧼',
    title: 'Standard Wash',
    text: 'Our signature 48-hour service with gentle cleaning, eco-friendly detergents, and basic folding.',
    price: 'From 50 QAR',
  },
  {
    id: 'express',
    icon: '⚡',
    title: 'Express Wash',
    text: 'Need it fast? Get 24-hour turnaround, priority processing, and premium care.',
    price: 'From 80 QAR',
  },
]

const Page3 = () => {
  const [selected, setSelected] = useState('standard')

  return (
    <section className="bg-white px-5 py-9 lg:px-8">
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-neutral-900 md:text-5xl">
          How Would You Like It Washed?
        </h2>
        <p className="mt-4 text-lg font-semibold uppercase tracking-wide text-[#D4AF37]">
          Choose Your Experience
        </p>
      </div>

      {/* Cards */}
      <div className="mx-auto mt-10 grid max-w-[1050px] gap-8 md:grid-cols-2">
        {options.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item.id)}
            className={`rounded-3xl bg-[#F5E0DA] p-6 text-left sm:p-10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.18)] ${
              selected === item.id ? 'shadow-lg' : 'shadow-none'
            }`}
          >
            <div className="text-4xl">{item.icon}</div>
            <h3 className="mt-3 text-2xl font-bold text-neutral-900">{item.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-neutral-700">{item.text}</p>
            <p className="mt-4 text-lg font-semibold text-[#D4AF37]">{item.price}</p>
          </button>
        ))}
      </div>

      {/* Continue */}
      <div className="mt-12 text-center">
        <Link
          to="/Services"
          className="inline-block rounded-full bg-[#D4AF37] px-5 py-2.5 text-sm font-medium text-neutral-900 shadow-md sm:px-7 sm:py-3 sm:text-base transition-all duration-300 hover:scale-105 hover:bg-[#e0bd4a] hover:shadow-lg"
        >
          Continue to Garment Selection
        </Link>
      </div>
    </section>
  )
}

export default Page3
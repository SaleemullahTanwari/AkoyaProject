// import { FaShieldAlt, FaUserCheck, FaClock } from "react-icons/fa";

// const features = [
//   {
//     icon: FaShieldAlt,
//     title: "Premium Quality",
//     desc: "We use only the finest eco-friendly detergents and state-of-the-art equipment",
//   },
//   {
//     icon: FaUserCheck,
//     title: "Personalized Service",
//     desc: "Tailored solutions for each garment with our expert fabric specialists",
//   },
//   {
//     icon: FaClock,
//     title: "Convenience",
//     desc: "24/7 booking with flexible pickup and delivery options",
//   },
// ];

// export default function WhyChoose() {
//   return (
//     <section className="bg-white px-4 py-20 sm:px-6">
//       <div className="mx-auto max-w-5xl">
//         <h2 className="text-center text-4xl font-light text-neutral-900 sm:text-5xl">
//           Why Choose <span className="text-[#d4af37]">Akoya</span>
//         </h2>

//         <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
//           {features.map(({ icon: Icon, title, desc }) => (
//             <div
//               key={title}
//               className="flex flex-col items-center rounded-2xl bg-[#f8f5f1] px-8 py-12 text-center"
//             >
//               <Icon className="text-5xl text-[#d4af37]" />
//               <h3 className="mt-8 text-2xl font-semibold text-neutral-900">{title}</h3>
//               <p className="mt-6 text-lg leading-9 text-neutral-700">{desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }








import { FaShieldAlt, FaUserCheck, FaClock } from "react-icons/fa";

const features = [
  {
    icon: FaShieldAlt,
    title: "Premium Quality",
    desc: "We use only the finest eco-friendly detergents and state-of-the-art equipment",
  },
  {
    icon: FaUserCheck,
    title: "Personalized Service",
    desc: "Tailored solutions for each garment with our expert fabric specialists",
  },
  {
    icon: FaClock,
    title: "Convenience",
    desc: "24/7 booking with flexible pickup and delivery options",
  },
];

export default function WhyChoose() {
  return (
    <section className="bg-white px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-4xl font-light text-neutral-900 sm:text-5xl">
          Why Choose <span className="text-[#d4af37]">Akoya</span>
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex flex-col items-center rounded-2xl bg-[#f8f5f1] px-6 py-8 text-center"
            >
              <Icon className="text-4xl text-[#d4af37]" />
              <h3 className="mt-4 text-xl font-semibold text-neutral-900">{title}</h3>
              <p className="mt-3 text-base leading-7 text-neutral-700">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
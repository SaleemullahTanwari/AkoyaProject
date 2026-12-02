

// // import { useState } from "react";

// // const categories = ["All", "Dry Cleaning", "Pressing", "Specialty", "Traditional", "Express", "Add-On"];


// // const FALLBACK_IMAGE = "https://picsum.photos/seed/akoya-fallback/600/300";

// // // ====== HAR SERVICE KI IMAGE YAHAN BADLEIN (image: "apna link") ======
// // const services = [
// //   // Dry Cleaning
// //   {
// //     id: 1,
// //     name: "Dry Cleaning",
// //     category: "Dry Cleaning",
// //     price: "From 6 QAR",
// //       icon: "🧥",
   
// //     desc: "Expert care for suits and delicate fabrics using eco-friendly solvents",
// //     image: "https://lundary.vercel.app/home/dryCleaning.jpg",
// //   },
// //   {
// //     id: 2,
// //     name: "Suit Cleaning",
// //     category: "Dry Cleaning",
// //     price: "From 18 QAR",
// //      icon: "👔",
// //     desc: "Full two-piece suit cleaning with careful shape retention",
// //     image: "https://lundary.vercel.app/home/exectivePressing.jpg",
// //   },
// //   {
// //     id: 3,
// //     name: "Coat & Jacket Cleaning",
// //     category: "Dry Cleaning",
// //     price: "From 15 QAR",
  
// //    icon: "🕴️",
// //     desc: "Deep cleaning for winter coats, blazers and heavy jackets",
// //     image: "https://lundary.vercel.app/home/care.jpg",
// //   },
// //   {
// //     id: 4,
// //     name: "Dress Cleaning",
// //     category: "Dry Cleaning",
// //     price: "From 12 QAR",
// //     icon: "👗",
// //     desc: "Gentle cleaning for evening wear and everyday dresses",
// //     image: "https://lundary.vercel.app/home/care.jpg",
// //   },
// //   {
// //     id: 5,
// //     name: "Knitwear Cleaning",
// //     category: "Dry Cleaning",
// //     price: "From 8 QAR",
// //     icon: "🧶",
// //     desc: "Soft handling that keeps wool and cashmere in shape",
// //     image: "https://lundary.vercel.app/home/sehedulePickup.jpg",
// //   },

// //   // Pressing
// //   {
// //     id: 6,
// //     name: "Executive Pressing",
// //     category: "Pressing",
// //     price: "From 3 QAR",
// //     icon: "👕",
// //     desc: "Crisp finishes for business attire with precision steam technology",
// //     image: "https://lundary.vercel.app/home/fragrance.jpg",
// //   },
// //   {
// //     id: 7,
// //     name: "Shirt Pressing",
// //     category: "Pressing",
// //     price: "From 3 QAR",
// //     icon: "👔",
// //     desc: "Sharp collars and smooth sleeves, ready to wear",
// //     image: "https://lundary.vercel.app/services/dishdasha.webp",
// //   },
// //   {
// //     id: 8,
// //     name: "Steam Pressing",
// //     category: "Pressing",
// //     price: "From 4 QAR",
// //     icon: "♨️",
// //     desc: "Wrinkle-free finish with gentle, fabric-safe steam",
// //     image: "https://lundary.vercel.app/services/child_dishdasha.jpg",
// //   },
// //   {
// //     id: 9,
// //     name: "Trouser Pressing",
// //     category: "Pressing",
// //     price: "From 4 QAR",
// //     icon: "👖",
// //     desc: "Perfect creases and a clean, tailored look",
// //     image: "https://lundary.vercel.app/services/bisht.jpg",
// //   },

// //   // Specialty
// //   {
// //     id: 10,
// //     name: "Couture Care",
// //     category: "Specialty",
// //     price: "From 7 QAR",
// //     icon: "💃",
// //     desc: "Hand-cleaning for designer garments and delicate fabrics",
// //     image: "https://lundary.vercel.app/services/ghutra.jpg",
// //   },
// //   {
// //     id: 11,
// //     name: "Leather Care",
// //     category: "Specialty",
// //     price: "From 40 QAR",
// //     icon: "🧳",
// //     desc: "Cleaning and conditioning for leather and suede items",
// //     image: "https://lundary.vercel.app/services/kurta.jpg",
// //   },
// //   {
// //     id: 12,
// //     name: "Wedding Gown Care",
// //     category: "Specialty",
// //     price: "From 150 QAR",
// //     icon: "👰",
// //     desc: "Careful cleaning and preservation for bridal wear",
// //     image: "https://lundary.vercel.app/services/kurtaPajama.jpg",
// //   },
// //   {
// //     id: 13,
// //     name: "Curtain Cleaning",
// //     category: "Specialty",
// //     price: "From 20 QAR",
// //     icon: "🪟",
// //     desc: "Dust and odor removal for curtains and drapes",
// //     image: "https://lundary.vercel.app/services/kurtaPajama.jpg",
// //   },
// //   {
// //     id: 14,
// //     name: "Carpet Cleaning",
// //     category: "Specialty",
// //     price: "From 25 QAR",
// //     icon: "🧼",
// //     desc: "Deep cleaning for rugs and carpets of all sizes",
// //     image: "https://lundary.vercel.app/services/jalabiya.jpg",
// //   },

// //   // Traditional
// //   {
// //     id: 15,
// //     name: "Bisht Restoration",
// //     category: "Traditional",
// //     price: "From 25 QAR",
// //     icon: "🕌",
// //     desc: "Traditional cleaning and pressing for Qatari formal wear",
// //     image: "https://lundary.vercel.app/services/abaya.jpg",
// //   },
// //   {
// //     id: 16,
// //     name: "Thobe Cleaning",
// //     category: "Traditional",
// //     price: "From 5 QAR",
// //     icon: "🥼",
// //     desc: "Bright, fresh thobes with a sharp, clean finish",
// //     image: "https://lundary.vercel.app/services/abaya_special.jpg",
// //   },
// //   {
// //     id: 17,
// //     name: "Abaya Care",
// //     category: "Traditional",
// //     price: "From 8 QAR",
// //     icon: "🧕",
// //     desc: "Gentle cleaning that protects embroidery and fabric",
// //     image: "https://lundary.vercel.app/services/hijab.png",
// //   },
// //   {
// //     id: 18,
// //     name: "Ghutra Pressing",
// //     category: "Traditional",
// //     price: "From 3 QAR",
// //     icon: "🎩",
// //     desc: "Neat starching and pressing for ghutra and shemagh",
// //     image: "https://lundary.vercel.app/services/gent_suit.jpg",
// //   },

// //   // Express
// //   {
// //     id: 19,
// //     name: "Express Service",
// //     category: "Express",
// //     price: "+30% Premium",
// //     icon: "⚡",
// //     desc: "3-hour turnaround for urgent garment needs",
// //     image: "https://lundary.vercel.app/services/dress.jpg",
// //   },
// //   {
// //     id: 20,
// //     name: "Same-Day Pressing",
// //     category: "Express",
// //     price: "+20% Premium",
// //     icon: "⏱️",
// //     desc: "Drop off in the morning, collect the same evening",
// //     image: "https://lundary.vercel.app/services/dressLong.jpg",
// //   },
// //   {
// //     id: 21,
// //     name: "Express Dry Cleaning",
// //     category: "Express",
// //     price: "+30% Premium",
// //     icon: "🚀",
// //     desc: "Fast dry cleaning without compromising on quality",
// //     image: "https://lundary.vercel.app/services/overcoat.jpg",
// //   },

// //   // Add-On
// //   {
// //     id: 22,
// //     name: "Fragrance Infusion",
// //     category: "Add-On",
// //     price: "5 QAR",
// //     icon: "🌸",
// //     desc: "Luxury scent options for your garments",
// //     image: "https://lundary.vercel.app/services/military_suite.jpg",
// //   },
// //   {
// //     id: 23,
// //     name: "Stain Treatment",
// //     category: "Add-On",
// //     price: "From 5 QAR",
// //     icon: "✨",
// //     desc: "Targeted treatment for stubborn and set-in stains",
// //     image: "https://lundary.vercel.app/services/blouse.jpg",
// //   },
// //   {
// //     id: 24,
// //     name: "Garment Repair",
// //     category: "Add-On",
// //     price: "From 6 QAR",
// //     icon: "🧵",
// //     desc: "Button, zip and hem repairs done with care",
// //     image: "https://lundary.vercel.app/services/bathrob.jpg",
// //   },
// // ];

// // export default function Services() {
// //   const [filter, setFilter] = useState("All");

// //   const visible = filter === "All" ? services : services.filter((s) => s.category === filter);

// //   return (
// //     <section id="services" className="bg-[#f8f5f1] px-4 py-16 sm:px-6">
// //       <div className="mx-auto max-w-6xl">
// //         {/* Heading */}
// //         <div className="text-center">
// //           <h2 className="text-4xl font-light text-neutral-800">Our Services</h2>
// //           <div className="mt-4 flex items-center justify-center gap-4">
// //             <span className="h-px w-14 bg-[#d4af37]" />
// //             <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#d4af37]">
// //               Luxury Garment Care
// //             </p>
// //             <span className="h-px w-14 bg-[#d4af37]" />
// //           </div>
// //         </div>

// //         {/* Filter tabs */}
// //         <div className="mt-10 flex flex-wrap justify-center gap-3">
// //           {categories.map((c) => (
// //             <button
// //               key={c}
// //               onClick={() => setFilter(c)}
// //               className={`rounded-full px-4 py-2 text-xs font-semibold shadow-sm transition ${
// //                 filter === c
// //                   ? "bg-neutral-900 text-[#d4af37]"
// //                   : "bg-white text-neutral-900 hover:bg-neutral-100"
// //               }`}
// //             >
// //               {c}
// //             </button>
// //           ))}
// //         </div>

// //         {/* Cards (map loop) */}
// //       <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
// //           {visible.map((s) => (
// //             <article
// //               key={s.id}
// //               className="flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_4px_18px_rgba(0,0,0,0.07)]"
// //             >
// //               {/* Image + icon badge */}
// //               <div className="relative h-55 w-[100%] overflow-hidden">
// //                 <img
// //                   src={s.image || FALLBACK_IMAGE}
// //                   alt={s.name}
// //                   loading="lazy"
// //                   onError={(e) => {
// //                     e.currentTarget.onerror = null; // infinite loop se bachne ke liye
// //                     e.currentTarget.src = FALLBACK_IMAGE;
// //                   }}
// //                   className="h-full w-full object-cover"
// //                 />
// //                 <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#d4af37] text-base shadow">
// //                   {s.icon}
// //                 </span>
// //               </div>

// //               {/* Body */}
// //               <div className="flex flex-1 flex-col p-5">
// //                 <div className="flex items-baseline justify-between gap-3">
// //                   <h3 className="text-base font-semibold text-neutral-900">{s.name}</h3>
// //                   <span className="whitespace-nowrap text-xs font-semibold text-[#d4af37]">
// //                     {s.price}
// //                   </span>
// //                 </div>

// //                 <p className="mt-3 text-[13px] leading-relaxed text-neutral-700">{s.desc}</p>

// //                 <div className="mt-auto border-t border-[#d4af37]/30 pt-4">
// //                   <button className="flex w-full items-center justify-center gap-2 rounded-md bg-[#d4af37] py-2.5 text-sm font-semibold text-neutral-900 transition-colors duration-300 hover:bg-black hover:text-white">
// //                     Order <span className="text-base leading-none">+</span>
// //                   </button>
// //                 </div>
// //               </div>
// //             </article>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }




// import { useState } from "react";

// const categories = ["All", "Dry Cleaning", "Pressing", "Specialty", "Traditional", "Express", "Add-On"];

// const FALLBACK_IMAGE = "https://picsum.photos/seed/akoya-fallback/600/300";

// // ====== HAR SERVICE KI IMAGE YAHAN BADLEIN (image: "apna link") ======
// const services = [
//   // Dry Cleaning
//   {
//     id: 1,
//     name: "Dry Cleaning",
//     category: "Dry Cleaning",
//     price: "From 6 QAR",
//     icon: "🧥",
//     desc: "Expert care for suits and delicate fabrics using eco-friendly solvents",
//     image: "https://lundary.vercel.app/home/dryCleaning.jpg",
//   },
//   {
//     id: 2,
//     name: "Suit Cleaning",
//     category: "Dry Cleaning",
//     price: "From 18 QAR",
//     icon: "👔",
//     desc: "Full two-piece suit cleaning with careful shape retention",
//     image: "https://lundary.vercel.app/home/exectivePressing.jpg",
//   },
//   {
//     id: 3,
//     name: "Coat & Jacket Cleaning",
//     category: "Dry Cleaning",
//     price: "From 15 QAR",
//     icon: "🕴️",
//     desc: "Deep cleaning for winter coats, blazers and heavy jackets",
//     image: "https://lundary.vercel.app/home/care.jpg",
//   },
//   {
//     id: 4,
//     name: "Dress Cleaning",
//     category: "Dry Cleaning",
//     price: "From 12 QAR",
//     icon: "👗",
//     desc: "Gentle cleaning for evening wear and everyday dresses",
//     image: "https://lundary.vercel.app/home/care.jpg",
//   },
//   {
//     id: 5,
//     name: "Knitwear Cleaning",
//     category: "Dry Cleaning",
//     price: "From 8 QAR",
//     icon: "🧶",
//     desc: "Soft handling that keeps wool and cashmere in shape",
//     image: "https://lundary.vercel.app/home/sehedulePickup.jpg",
//   },

//   // Pressing
//   {
//     id: 6,
//     name: "Executive Pressing",
//     category: "Pressing",
//     price: "From 3 QAR",
//     icon: "👕",
//     desc: "Crisp finishes for business attire with precision steam technology",
//     image: "https://lundary.vercel.app/home/fragrance.jpg",
//   },
//   {
//     id: 7,
//     name: "Shirt Pressing",
//     category: "Pressing",
//     price: "From 3 QAR",
//     icon: "👔",
//     desc: "Sharp collars and smooth sleeves, ready to wear",
//     image: "https://lundary.vercel.app/services/dishdasha.webp",
//   },
//   {
//     id: 8,
//     name: "Steam Pressing",
//     category: "Pressing",
//     price: "From 4 QAR",
//     icon: "♨️",
//     desc: "Wrinkle-free finish with gentle, fabric-safe steam",
//     image: "https://lundary.vercel.app/services/child_dishdasha.jpg",
//   },
//   {
//     id: 9,
//     name: "Trouser Pressing",
//     category: "Pressing",
//     price: "From 4 QAR",
//     icon: "👖",
//     desc: "Perfect creases and a clean, tailored look",
//     image: "https://lundary.vercel.app/services/bisht.jpg",
//   },

//   // Specialty
//   {
//     id: 10,
//     name: "Couture Care",
//     category: "Specialty",
//     price: "From 7 QAR",
//     icon: "💃",
//     desc: "Hand-cleaning for designer garments and delicate fabrics",
//     image: "https://lundary.vercel.app/services/ghutra.jpg",
//   },
//   {
//     id: 11,
//     name: "Leather Care",
//     category: "Specialty",
//     price: "From 40 QAR",
//     icon: "🧳",
//     desc: "Cleaning and conditioning for leather and suede items",
//     image: "https://lundary.vercel.app/services/kurta.jpg",
//   },
//   {
//     id: 12,
//     name: "Wedding Gown Care",
//     category: "Specialty",
//     price: "From 150 QAR",
//     icon: "👰",
//     desc: "Careful cleaning and preservation for bridal wear",
//     image: "https://lundary.vercel.app/services/kurtaPajama.jpg",
//   },
//   {
//     id: 13,
//     name: "Curtain Cleaning",
//     category: "Specialty",
//     price: "From 20 QAR",
//     icon: "🪟",
//     desc: "Dust and odor removal for curtains and drapes",
//     image: "https://lundary.vercel.app/services/kurtaPajama.jpg",
//   },
//   {
//     id: 14,
//     name: "Carpet Cleaning",
//     category: "Specialty",
//     price: "From 25 QAR",
//     icon: "🧼",
//     desc: "Deep cleaning for rugs and carpets of all sizes",
//     image: "https://lundary.vercel.app/services/jalabiya.jpg",
//   },

//   // Traditional
//   {
//     id: 15,
//     name: "Bisht Restoration",
//     category: "Traditional",
//     price: "From 25 QAR",
//     icon: "🕌",
//     desc: "Traditional cleaning and pressing for Qatari formal wear",
//     image: "https://lundary.vercel.app/services/abaya.jpg",
//   },
//   {
//     id: 16,
//     name: "Thobe Cleaning",
//     category: "Traditional",
//     price: "From 5 QAR",
//     icon: "🥼",
//     desc: "Bright, fresh thobes with a sharp, clean finish",
//     image: "https://lundary.vercel.app/services/abaya_special.jpg",
//   },
//   {
//     id: 17,
//     name: "Abaya Care",
//     category: "Traditional",
//     price: "From 8 QAR",
//     icon: "🧕",
//     desc: "Gentle cleaning that protects embroidery and fabric",
//     image: "https://lundary.vercel.app/services/hijab.png",
//   },
//   {
//     id: 18,
//     name: "Ghutra Pressing",
//     category: "Traditional",
//     price: "From 3 QAR",
//     icon: "🎩",
//     desc: "Neat starching and pressing for ghutra and shemagh",
//     image: "https://lundary.vercel.app/services/gent_suit.jpg",
//   },

//   // Express
//   {
//     id: 19,
//     name: "Express Service",
//     category: "Express",
//     price: "+30% Premium",
//     icon: "⚡",
//     desc: "3-hour turnaround for urgent garment needs",
//     image: "https://lundary.vercel.app/services/dress.jpg",
//   },
//   {
//     id: 20,
//     name: "Same-Day Pressing",
//     category: "Express",
//     price: "+20% Premium",
//     icon: "⏱️",
//     desc: "Drop off in the morning, collect the same evening",
//     image: "https://lundary.vercel.app/services/dressLong.jpg",
//   },
//   {
//     id: 21,
//     name: "Express Dry Cleaning",
//     category: "Express",
//     price: "+30% Premium",
//     icon: "🚀",
//     desc: "Fast dry cleaning without compromising on quality",
//     image: "https://lundary.vercel.app/services/overcoat.jpg",
//   },

//   // Add-On
//   {
//     id: 22,
//     name: "Fragrance Infusion",
//     category: "Add-On",
//     price: "5 QAR",
//     icon: "🌸",
//     desc: "Luxury scent options for your garments",
//     image: "https://lundary.vercel.app/services/military_suite.jpg",
//   },
//   {
//     id: 23,
//     name: "Stain Treatment",
//     category: "Add-On",
//     price: "From 5 QAR",
//     icon: "✨",
//     desc: "Targeted treatment for stubborn and set-in stains",
//     image: "https://lundary.vercel.app/services/blouse.jpg",
//   },
//   {
//     id: 24,
//     name: "Garment Repair",
//     category: "Add-On",
//     price: "From 6 QAR",
//     icon: "🧵",
//     desc: "Button, zip and hem repairs done with care",
//     image: "https://lundary.vercel.app/services/bathrob.jpg",
//   },
// ];

// export default function Services() {
//   const [filter, setFilter] = useState("All");

//   const visible = filter === "All" ? services : services.filter((s) => s.category === filter);

//   return (
//     <section id="services" className="bg-[#f8f5f1] px-4 py-16 sm:px-6">
//       <div className="mx-auto max-w-6xl">
//         {/* Heading */}
//         <div className="text-center">
//           <h2 className="text-4xl font-light text-neutral-800">Our Services</h2>
//           <div className="mt-4 flex items-center justify-center gap-4">
//             <span className="h-px w-14 bg-[#d4af37]" />
//             <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#d4af37]">
//               Luxury Garment Care
//             </p>
//             <span className="h-px w-14 bg-[#d4af37]" />
//           </div>
//         </div>

//         {/* Filter tabs */}
//         <div className="mt-10 flex flex-wrap justify-center gap-3">
//           {categories.map((c) => (
//             <button
//               key={c}
//               onClick={() => setFilter(c)}
//               className={`rounded-full px-4 py-2 text-xs font-semibold shadow-sm transition ${
//                 filter === c
//                   ? "bg-neutral-900 text-[#d4af37]"
//                   : "bg-white text-neutral-900 hover:bg-neutral-100"
//               }`}
//             >
//               {c}
//             </button>
//           ))}
//         </div>

//         {/* Cards (map loop) */}
//         <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
//           {visible.map((s) => (
//             <article
//               key={s.id}
//               className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_4px_18px_rgba(0,0,0,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(0,0,0,0.18)]"
//             >
//               {/* Image + icon badge */}
//               <div className="relative h-56 w-full overflow-hidden">
//                 <img
//                   src={s.image || FALLBACK_IMAGE}
//                   alt={s.name}
//                   loading="lazy"
//                   onError={(e) => {
//                     e.currentTarget.onerror = null; // infinite loop se bachne ke liye
//                     e.currentTarget.src = FALLBACK_IMAGE;
//                   }}
//                   className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
//                 />
//                 <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#d4af37] text-base shadow">
//                   {s.icon}
//                 </span>
//               </div>

//               {/* Body */}
//               <div className="flex flex-1 flex-col p-5">
//                 <div className="flex items-baseline justify-between gap-3">
//                   <h3 className="text-base font-semibold text-neutral-900">{s.name}</h3>
//                   <span className="whitespace-nowrap text-xs font-semibold text-[#d4af37]">
//                     {s.price}
//                   </span>
//                 </div>

//                 <p className="mt-3 text-[13px] leading-relaxed text-neutral-700">{s.desc}</p>

//                 <div className="mt-auto border-t border-[#d4af37]/30 pt-4">
//                   <button className="flex w-full items-center justify-center gap-2 rounded-md bg-[#d4af37] py-2.5 text-sm font-semibold text-neutral-900 transition-colors duration-300 hover:bg-black hover:text-white">
//                     Order <span className="text-base leading-none">+</span>
//                   </button>
//                 </div>
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }






import { useState } from "react";
import { useNavigate } from "react-router-dom";

const categories = ["All", "Dry Cleaning", "Pressing", "Specialty", "Traditional", "Express", "Add-On"];

const FALLBACK_IMAGE = "https://picsum.photos/seed/akoya-fallback/600/300";

// Route of your booking page (same as in your <Route path="...">)
const BOOKING_ROUTE = "/book-now";

// ====== HAR SERVICE KI IMAGE YAHAN BADLEIN (image: "apna link") ======
const services = [
  // Dry Cleaning
  {
    id: 1,
    name: "Dry Cleaning",
    category: "Dry Cleaning",
    price: "From 6 QAR",
    icon: "🧥",
    desc: "Expert care for suits and delicate fabrics using eco-friendly solvents",
    image: "https://lundary.vercel.app/home/dryCleaning.jpg",
  },
  {
    id: 2,
    name: "Suit Cleaning",
    category: "Dry Cleaning",
    price: "From 18 QAR",
    icon: "👔",
    desc: "Full two-piece suit cleaning with careful shape retention",
    image: "https://lundary.vercel.app/home/exectivePressing.jpg",
  },
  {
    id: 3,
    name: "Coat & Jacket Cleaning",
    category: "Dry Cleaning",
    price: "From 15 QAR",
    icon: "🕴️",
    desc: "Deep cleaning for winter coats, blazers and heavy jackets",
    image: "https://lundary.vercel.app/home/care.jpg",
  },
  {
    id: 4,
    name: "Dress Cleaning",
    category: "Dry Cleaning",
    price: "From 12 QAR",
    icon: "👗",
    desc: "Gentle cleaning for evening wear and everyday dresses",
    image: "https://lundary.vercel.app/home/care.jpg",
  },
  {
    id: 5,
    name: "Knitwear Cleaning",
    category: "Dry Cleaning",
    price: "From 8 QAR",
    icon: "🧶",
    desc: "Soft handling that keeps wool and cashmere in shape",
    image: "https://lundary.vercel.app/home/sehedulePickup.jpg",
  },

  // Pressing
  {
    id: 6,
    name: "Executive Pressing",
    category: "Pressing",
    price: "From 3 QAR",
    icon: "👕",
    desc: "Crisp finishes for business attire with precision steam technology",
    image: "https://lundary.vercel.app/home/fragrance.jpg",
  },
  {
    id: 7,
    name: "Shirt Pressing",
    category: "Pressing",
    price: "From 3 QAR",
    icon: "👔",
    desc: "Sharp collars and smooth sleeves, ready to wear",
    image: "https://lundary.vercel.app/services/dishdasha.webp",
  },
  {
    id: 8,
    name: "Steam Pressing",
    category: "Pressing",
    price: "From 4 QAR",
    icon: "♨️",
    desc: "Wrinkle-free finish with gentle, fabric-safe steam",
    image: "https://lundary.vercel.app/services/child_dishdasha.jpg",
  },
  {
    id: 9,
    name: "Trouser Pressing",
    category: "Pressing",
    price: "From 4 QAR",
    icon: "👖",
    desc: "Perfect creases and a clean, tailored look",
    image: "https://lundary.vercel.app/services/bisht.jpg",
  },

  // Specialty
  {
    id: 10,
    name: "Couture Care",
    category: "Specialty",
    price: "From 7 QAR",
    icon: "💃",
    desc: "Hand-cleaning for designer garments and delicate fabrics",
    image: "https://lundary.vercel.app/services/ghutra.jpg",
  },
  {
    id: 11,
    name: "Leather Care",
    category: "Specialty",
    price: "From 40 QAR",
    icon: "🧳",
    desc: "Cleaning and conditioning for leather and suede items",
    image: "https://lundary.vercel.app/services/kurta.jpg",
  },
  {
    id: 12,
    name: "Wedding Gown Care",
    category: "Specialty",
    price: "From 150 QAR",
    icon: "👰",
    desc: "Careful cleaning and preservation for bridal wear",
    image: "https://lundary.vercel.app/services/kurtaPajama.jpg",
  },
  {
    id: 13,
    name: "Curtain Cleaning",
    category: "Specialty",
    price: "From 20 QAR",
    icon: "🪟",
    desc: "Dust and odor removal for curtains and drapes",
    image: "https://lundary.vercel.app/services/kurtaPajama.jpg",
  },
  {
    id: 14,
    name: "Carpet Cleaning",
    category: "Specialty",
    price: "From 25 QAR",
    icon: "🧼",
    desc: "Deep cleaning for rugs and carpets of all sizes",
    image: "https://lundary.vercel.app/services/jalabiya.jpg",
  },

  // Traditional
  {
    id: 15,
    name: "Bisht Restoration",
    category: "Traditional",
    price: "From 25 QAR",
    icon: "🕌",
    desc: "Traditional cleaning and pressing for Qatari formal wear",
    image: "https://lundary.vercel.app/services/abaya.jpg",
  },
  {
    id: 16,
    name: "Thobe Cleaning",
    category: "Traditional",
    price: "From 5 QAR",
    icon: "🥼",
    desc: "Bright, fresh thobes with a sharp, clean finish",
    image: "https://lundary.vercel.app/services/abaya_special.jpg",
  },
  {
    id: 17,
    name: "Abaya Care",
    category: "Traditional",
    price: "From 8 QAR",
    icon: "🧕",
    desc: "Gentle cleaning that protects embroidery and fabric",
    image: "https://lundary.vercel.app/services/hijab.png",
  },
  {
    id: 18,
    name: "Ghutra Pressing",
    category: "Traditional",
    price: "From 3 QAR",
    icon: "🎩",
    desc: "Neat starching and pressing for ghutra and shemagh",
    image: "https://lundary.vercel.app/services/gent_suit.jpg",
  },

  // Express
  {
    id: 19,
    name: "Express Service",
    category: "Express",
    price: "+30% Premium",
    icon: "⚡",
    desc: "3-hour turnaround for urgent garment needs",
    image: "https://lundary.vercel.app/services/dress.jpg",
  },
  {
    id: 20,
    name: "Same-Day Pressing",
    category: "Express",
    price: "+20% Premium",
    icon: "⏱️",
    desc: "Drop off in the morning, collect the same evening",
    image: "https://lundary.vercel.app/services/dressLong.jpg",
  },
  {
    id: 21,
    name: "Express Dry Cleaning",
    category: "Express",
    price: "+30% Premium",
    icon: "🚀",
    desc: "Fast dry cleaning without compromising on quality",
    image: "https://lundary.vercel.app/services/overcoat.jpg",
  },

  // Add-On
  {
    id: 22,
    name: "Fragrance Infusion",
    category: "Add-On",
    price: "5 QAR",
    icon: "🌸",
    desc: "Luxury scent options for your garments",
    image: "https://lundary.vercel.app/services/military_suite.jpg",
  },
  {
    id: 23,
    name: "Stain Treatment",
    category: "Add-On",
    price: "From 5 QAR",
    icon: "✨",
    desc: "Targeted treatment for stubborn and set-in stains",
    image: "https://lundary.vercel.app/services/blouse.jpg",
  },
  {
    id: 24,
    name: "Garment Repair",
    category: "Add-On",
    price: "From 6 QAR",
    icon: "🧵",
    desc: "Button, zip and hem repairs done with care",
    image: "https://lundary.vercel.app/services/bathrob.jpg",
  },
];

export default function Services() {
  const [filter, setFilter] = useState("All");
  const navigate = useNavigate();

  const visible = filter === "All" ? services : services.filter((s) => s.category === filter);

  const goToBooking = () => {
    navigate(BOOKING_ROUTE);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="services" className="bg-[#f8f5f1] px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-4xl font-light text-neutral-800">Our Services</h2>
          <div className="mt-4 flex items-center justify-center gap-4">
            <span className="h-px w-14 bg-[#d4af37]" />
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#d4af37]">
              Luxury Garment Care
            </p>
            <span className="h-px w-14 bg-[#d4af37]" />
          </div>
        </div>

        {/* Filter tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-full px-4 py-2 text-xs font-semibold shadow-sm transition ${
                filter === c
                  ? "bg-neutral-900 text-[#d4af37]"
                  : "bg-white text-neutral-900 hover:bg-neutral-100"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Cards (map loop) */}
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((s) => (
            <article
              key={s.id}
              className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_4px_18px_rgba(0,0,0,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(0,0,0,0.18)]"
            >
              {/* Image + icon badge */}
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={s.image || FALLBACK_IMAGE}
                  alt={s.name}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null; // infinite loop se bachne ke liye
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                />
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#d4af37] text-base shadow">
                  {s.icon}
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-base font-semibold text-neutral-900">{s.name}</h3>
                  <span className="whitespace-nowrap text-xs font-semibold text-[#d4af37]">
                    {s.price}
                  </span>
                </div>

                <p className="mt-3 text-[13px] leading-relaxed text-neutral-700">{s.desc}</p>

                <div className="mt-auto border-t border-[#d4af37]/30 pt-4">
                  <button
                    type="button"
                    onClick={goToBooking}
                    className="flex w-full items-center justify-center gap-2 rounded-md bg-[#d4af37] py-2.5 text-sm font-semibold text-neutral-900 transition-colors duration-300 hover:bg-black hover:text-white"
                  >
                    Order <span className="text-base leading-none">+</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
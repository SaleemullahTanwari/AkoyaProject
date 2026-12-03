
// import { Sparkles, Plus, Info, Check } from "lucide-react";

// const Page7 = () => {
//   const benefits = [
//     "Priority scheduling with 2-hour pickup windows",
//     "Dedicated garment concierge",
//     "Complimentary fragrance infusion",
//     "Luxury packaging as standard",
//     "Bi-annual complimentary couture care",
//     "Exclusive seasonal offers",
//   ];

//   return (
//     <section className="w-full border-y border-[#b99625] border-t-[3px] border-b-[3px] border-[#D9B332] bg-[#1D1D1D] px-5 py-16 md:px-10 lg:py-24">

//       <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-12">

//         {/* Left Image */}
//         <div className="relative">

//           {/* Image */}
//           <div className="group relative h-[400px] overflow-hidden rounded-2xl shadow-2xl md:h-[550px]">

//             <img
//               src="	https://lundary.vercel.app/home/aquaClub.jpg"
//               alt="Akoya Club Luxury Collection"
//               className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
//             />

//             {/* Dark Overlay */}
//             <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

//           </div>

//           {/* Exclusive Badge */}
//           <div className="absolute -top-5 right-0 z-10 flex items-center gap-2 rounded-full bg-[#D9B332] px-4 py-2.5 text-xs font-bold text-black shadow-lg sm:px-6 sm:py-4 sm:text-sm md:-right-5">
//             <Sparkles size={18} />
//             EXCLUSIVE
//           </div>

//         </div>

//         {/* Right Content */}
//         <div className="text-white">

//           {/* Title */}
//           <h2 className="mb-3 text-3xl font-light text-[#D9B332] md:text-4xl">
//             Akoya Club
//           </h2>

//           <h3 className="mb-6 text-base font-bold tracking-[2px] text-gray-300">
//             FOR THE FEW WHO KNOW
//           </h3>

//           {/* Golden Line */}
//           <div className="mb-7 h-[2px] w-20 bg-[#D9B332]"></div>

//           {/* Description */}
//           <p className="mb-8 text-sm leading-7 text-gray-300 md:text-base">
//             Our invitation-only membership program offers unparalleled
//             benefits for those who demand the absolute best in garment
//             care and convenience.
//           </p>

//           {/* Benefits */}
//           <div className="mb-10 space-y-5">

//             {benefits.map((benefit, index) => (
//               <div
//                 key={index}
//                 className="group flex items-center gap-4 transition-all duration-300 hover:translate-x-2"
//               >
//                 <Check
//                   size={18}
//                   className="shrink-0 text-[#D9B332]"
//                 />

//                 <p className="text-sm text-gray-200 md:text-base">
//                   {benefit}
//                 </p>
//               </div>
//             ))}

//           </div>

//           {/* Buttons */}
//           <div className="flex flex-wrap items-center gap-4">

//             {/* Request Invitation */}
//             <button className="group flex items-center gap-3 rounded-full border-2 border-[#D9B332] px-5 py-3 text-sm font-semibold sm:px-7 sm:py-4 text-[#D9B332] transition-all duration-300 hover:bg-[#D9B332] hover:text-black">

//               Request Invitation

//               <Plus
//                 size={20}
//                 className="transition-transform duration-300 group-hover:rotate-90"
//               />

//             </button>

//             {/* Learn More */}
//             <button className="flex items-center gap-3 rounded-full bg-[#D9B332] px-6 py-3 text-sm font-semibold text-black transition-all sm:px-8 sm:py-4 duration-300 hover:bg-white">

//               Learn More

//               <Info size={17} />

//             </button>

//           </div>

//         </div>

//       </div>

//     </section>
//   );
// };

// export default Page7;






import { Sparkles, Plus, Info, Check } from "lucide-react";

const Page7 = () => {
  const benefits = [
    "Priority scheduling with 2-hour pickup windows",
    "Dedicated garment concierge",
    "Complimentary fragrance infusion",
    "Luxury packaging as standard",
    "Bi-annual complimentary couture care",
    "Exclusive seasonal offers",
  ];

  return (
    <section className="w-full border-y border-[#b99625] border-t-[3px] border-b-[3px] border-[#D9B332] bg-[#1D1D1D] px-5 py-16 md:px-10 lg:py-24">

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-12">

        {/* Left Image */}
        <div className="relative">

          {/* Image */}
          <div className="group relative h-[400px] overflow-hidden rounded-2xl shadow-2xl md:h-[550px]">

            <img
              src="	https://lundary.vercel.app/home/aquaClub.jpg"
              alt="Akoya Club Luxury Collection"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Dark Overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

          </div>

          {/* Exclusive Badge */}
          <div className="absolute -top-5 right-0 z-10 flex items-center gap-2 rounded-full bg-[#D9B332] px-4 py-2.5 text-xs font-bold text-black shadow-lg sm:px-6 sm:py-4 sm:text-sm md:-right-5">
            <Sparkles size={18} />
            EXCLUSIVE
          </div>

        </div>

        {/* Right Content */}
        <div className="text-white">

          {/* Title */}
          <h2 className="mb-3 text-3xl font-light text-[#D9B332] md:text-4xl">
            Akoya Club
          </h2>

          <h3 className="mb-6 text-base font-bold tracking-[2px] text-gray-300">
            FOR THE FEW WHO KNOW
          </h3>

          {/* Golden Line */}
          <div className="mb-7 h-[2px] w-20 bg-[#D9B332]"></div>

          {/* Description */}
          <p className="mb-8 text-sm leading-7 text-gray-300 md:text-base">
            Our invitation-only membership program offers unparalleled
            benefits for those who demand the absolute best in garment
            care and convenience.
          </p>

          {/* Benefits */}
          <div className="mb-10 space-y-5">

            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="group flex items-center gap-4 transition-all duration-300 hover:translate-x-2"
              >
                <Check
                  size={18}
                  className="shrink-0 text-[#D9B332]"
                />

                <p className="text-sm text-gray-200 md:text-base">
                  {benefit}
                </p>
              </div>
            ))}

          </div>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-4">

            {/* Request Invitation */}
            <button className="group flex items-center gap-3 rounded-full border-2 border-[#D9B332] px-5 py-3 text-sm font-semibold sm:px-7 sm:py-4 text-[#D9B332] transition-all duration-300 hover:bg-[#D9B332] hover:text-black">

              Request Invitation

              <Plus
                size={20}
                className="transition-transform duration-300 group-hover:rotate-90"
              />

            </button>

            {/* Learn More */}
            <button className="flex items-center gap-3 rounded-full bg-[#D9B332] px-6 py-3 text-sm font-semibold text-black transition-all sm:px-8 sm:py-4 duration-300 hover:bg-white">

              Learn More

              <Info size={17} />

            </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Page7;

// const steps = [
//   {
//     number: "1",
//     title: "Schedule Your Pickup",
//     description:
//       "Book through our app, WhatsApp, or website. We offer flexible 2-hour pickup windows.",
//     features: [
//       "24/7 booking availability",
//       "Recurring pickup scheduling available",
//     ],
//     video: "https://lundary.vercel.app/home/Pickup.mp4",
//     side: "left",
//   },
//   {
//     number: "2",
//     title: "Professional Collection",
//     description:
//       "Our uniformed valets arrive in discreet luxury vehicles with garment bags.",
//     features: [
//       "Contactless pickup available",
//       "Digital receipt provided",
//     ],
//     video: "https://lundary.vercel.app/home/professional_collection.mp4",
//     side: "right",
//   },
//   {
//     number: "3",
//     title: "Expert Processing",
//     description:
//       "Your garments receive specialized care at our state-of-the-art facility.",
//     features: [
//       "Individual garment tracking",
//       "Quality control at every stage",
//     ],
//     video: "https://lundary.vercel.app/home/ExpertProcessing.mp4",
//     side: "left",
//   },
//   {
//     number: "4",
//     title: "Luxury Delivery",
//     description:
//       "Impeccably packaged garments returned at your preferred time.",
//     features: [
//       "Same-day delivery available",
//       "Hanger-ready with protective covers",
//     ],
//     image: "https://lundary.vercel.app/home/luxury.jpg",
//     side: "right",
//   },
// ];

// // Video and Image Card

// const MediaCard = ({ step }) => {
//   return (
//     <div className="relative h-82 overflow-hidden rounded-lg shadow-lg transition-all duration-500 hover:scale-105 hover:shadow-2xl md:h-80">

//       {step.video ? (
//         <video
//           autoPlay
//           loop
//           muted
//           playsInline
//           className="h-full w-full object-cover"
//         >
//           <source src={step.video} type="video/mp4" />
//         </video>
//       ) : (
//         <img
//           src={step.image}
//           alt={step.title}
//           className="h-full w-full object-cover"
//         />
//       )}

//     </div>
//   );
// };
// // Text Card
// const StepInfo = ({ step }) => {
//   return (
//     <div className="rounded-lg bg-white p-6 shadow-md sm:p-10 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl">

//       <h3 className="mb-3 text-xl font-medium text-[#2E241F] sm:text-[26px]">
//         {step.title}
//       </h3>

//       <p className="mb-4 text-[16px] leading-6 text-gray-500">
//         {step.description}
//       </p>

//       <div className="border-t border-gray-200 pt-3">
//         {step.features.map((feature, index) => (
//           <p
//             key={index}
//             className="mb-2 text-xs text-gray-500"
//           >
//             <span className="mr-2 text-[#D9AF32]">✓</span>
//             {feature}
//           </p>
//         ))}
//       </div>

//     </div>
//   );
// };

// // Main Component
// const Page6 = () => {
//   return (
//     <section className="bg-[#F8F5F2] px-4 py-8">

//       {/* Heading */}
//       <div className="mb-12 text-center">

//         <h2 className="text-3xl font-light text-[#2E241F] md:text-4xl">
//           How It Works
//         </h2>

//         <div className="mt-3 flex items-center justify-center gap-3">
//           <span className="h-px w-12 bg-[#D9AF32]"></span>

//           <p className="text-[11px] font-semibold tracking-[3px] text-[#D9AF32]">
//             SEAMLESS PICKUP PROCESS
//           </p>

//           <span className="h-px w-12 bg-[#D9AF32]"></span>
//         </div>

//       </div>

//       {/* Steps */}
//       <div className="relative mx-auto max-w-5xl">

//         {/* Center Line */}
//         <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-[#D9AF32] md:block"></div>

//         <div className="space-y-10 md:space-y-14">

//           {steps.map((step) => (
//             <div
//               key={step.number}
//               className="relative grid items-center gap-5 md:grid-cols-[1fr_44px_1fr] md:gap-4"
//             >

//               {/* Left Content */}
//               <div className="md:order-1">
//                 {step.side === "left" ? (
//                   <MediaCard step={step} />
//                 ) : (
//                   <StepInfo step={step} />
//                 )}
//               </div>

//               {/* Center Number */}
//               <div className="absolute -left-2 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#D9AF32] text-sm font-bold text-white shadow-md md:static md:order-2 md:mx-auto md:h-10 md:w-10">
//                 {step.number}
//               </div>

//               {/* Right Content */}
//               <div className="md:order-3">
//                 {step.side === "right" ? (
//                   <MediaCard step={step} />
//                 ) : (
//                   <StepInfo step={step} />
//                 )}
//               </div>

//             </div>
//           ))}

//         </div>
//       </div>

//       {/* Button */}
//       <div className="mt-14 text-center">
//         <button className="rounded-full bg-[#2E241F] px-6 py-2.5 text-xs font-semibold tracking-wider sm:px-8 sm:py-3 text-white transition-all duration-300 hover:bg-[#D9AF32] hover:shadow-lg">
//           Schedule Your Pickup +
//         </button>
//       </div>

//     </section>
//   );
// };

// export default Page6;





const steps = [
  {
    number: "1",
    title: "Schedule Your Pickup",
    description:
      "Book through our app, WhatsApp, or website. We offer flexible 2-hour pickup windows.",
    features: [
      "24/7 booking availability",
      "Recurring pickup scheduling available",
    ],
    video: "https://lundary.vercel.app/home/Pickup.mp4",
    side: "left",
  },
  {
    number: "2",
    title: "Professional Collection",
    description:
      "Our uniformed valets arrive in discreet luxury vehicles with garment bags.",
    features: [
      "Contactless pickup available",
      "Digital receipt provided",
    ],
    video: "https://lundary.vercel.app/home/professional_collection.mp4",
    side: "right",
  },
  {
    number: "3",
    title: "Expert Processing",
    description:
      "Your garments receive specialized care at our state-of-the-art facility.",
    features: [
      "Individual garment tracking",
      "Quality control at every stage",
    ],
    video: "https://lundary.vercel.app/home/ExpertProcessing.mp4",
    side: "left",
  },
  {
    number: "4",
    title: "Luxury Delivery",
    description:
      "Impeccably packaged garments returned at your preferred time.",
    features: [
      "Same-day delivery available",
      "Hanger-ready with protective covers",
    ],
    image: "https://lundary.vercel.app/home/luxury.jpg",
    side: "right",
  },
];

// Video and Image Card

const MediaCard = ({ step }) => {
  return (
    <div className="relative h-82 overflow-hidden rounded-lg shadow-lg transition-all duration-500 hover:scale-105 hover:shadow-2xl md:h-80">

      {step.video ? (
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        >
          <source src={step.video} type="video/mp4" />
        </video>
      ) : (
        <img
          src={step.image}
          alt={step.title}
          className="h-full w-full object-cover"
        />
      )}

    </div>
  );
};
// Text Card
const StepInfo = ({ step }) => {
  return (
    <div className="rounded-lg bg-white p-6 shadow-md sm:p-10 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl">

      <h3 className="mb-3 text-xl font-medium text-[#2E241F] sm:text-[26px]">
        {step.title}
      </h3>

      <p className="mb-4 text-[16px] leading-6 text-gray-500">
        {step.description}
      </p>

      <div className="border-t border-gray-200 pt-3">
        {step.features.map((feature, index) => (
          <p
            key={index}
            className="mb-2 text-xs text-gray-500"
          >
            <span className="mr-2 text-[#D9AF32]">✓</span>
            {feature}
          </p>
        ))}
      </div>

    </div>
  );
};

// Main Component
const Page6 = () => {
  return (
    <section className="bg-[#F8F5F2] px-4 py-8">

      {/* Heading */}
      <div className="mb-12 text-center">

        <h2 className="text-3xl font-light text-[#2E241F] md:text-4xl">
          How It Works
        </h2>

        <div className="mt-3 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-[#D9AF32]"></span>

          <p className="text-[11px] font-semibold tracking-[3px] text-[#D9AF32]">
            SEAMLESS PICKUP PROCESS
          </p>

          <span className="h-px w-12 bg-[#D9AF32]"></span>
        </div>

      </div>

      {/* Steps */}
      <div className="relative mx-auto max-w-5xl">

        {/* Center Line */}
        <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-[#D9AF32] md:block"></div>

        <div className="space-y-10 md:space-y-14">

          {steps.map((step) => (
            <div
              key={step.number}
              className="relative grid items-center gap-5 md:grid-cols-[1fr_44px_1fr] md:gap-4"
            >

              {/* Left Content */}
              <div className="md:order-1">
                {step.side === "left" ? (
                  <MediaCard step={step} />
                ) : (
                  <StepInfo step={step} />
                )}
              </div>

              {/* Center Number */}
              <div className="absolute -left-2 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#D9AF32] text-sm font-bold text-white shadow-md md:static md:order-2 md:mx-auto md:h-10 md:w-10">
                {step.number}
              </div>

              {/* Right Content */}
              <div className="md:order-3">
                {step.side === "right" ? (
                  <MediaCard step={step} />
                ) : (
                  <StepInfo step={step} />
                )}
              </div>

            </div>
          ))}

        </div>
      </div>

      {/* Button */}
      <div className="mt-14 text-center">
        <button className="rounded-full bg-[#2E241F] px-6 py-2.5 text-xs font-semibold tracking-wider sm:px-8 sm:py-3 text-white transition-all duration-300 hover:bg-[#D9AF32] hover:shadow-lg">
          Schedule Your Pickup +
        </button>
      </div>

    </section>
  );
};

export default Page6;
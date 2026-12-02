
// import { useState, useEffect } from "react";
// import { createPortal } from "react-dom";

// const serviceTypes = [
//   {
//     id: "washing-ironing",
//     icon: "👕",
//     title: "Washing & Ironing",
//     desc: "Complete washing with ironing",
//   },
//   {
//     id: "washing-perfume",
//     icon: "✨",
//     title: "Washing, Ironing, and Perfume Services",
//     desc: "Complete washing with ironing and perfume services",
//   },
//   {
//     id: "dry-clean",
//     icon: "👔",
//     title: "Dry Clean",
//     desc: "Professional dry cleaning",
//   },
// ];

// const mens = [
//   { id: "thobe", icon: "🥼", name: "Thobe", price: 5 },
//   { id: "bisht", icon: "🧥", name: "Bisht", price: 25 },
//   { id: "mens-suit", icon: "🤵", name: "Men's Suit", price: 18 },
//   { id: "ghutra", icon: "👳", name: "Ghutra", price: 3 },
//   { id: "shirt", icon: "👕", name: "Shirt", price: 5 },
//   { id: "vest", icon: "🦺", name: "Vest", price: 4 },
//   { id: "coat", icon: "🧥", name: "Coat", price: 15 },
//   { id: "pajamas", icon: "🩳", name: "Pajamas", price: 3 },
//   { id: "military", icon: "🎖️", name: "Military Uniform", price: 10 },
//   { id: "overalls", icon: "👷", name: "Overalls", price: 8 },
//   { id: "lab-coat", icon: "🥼", name: "Lab Coat", price: 6 },
// ];

// const womens = [
//   { id: "abaya", icon: "🧕", name: "Abaya", price: 8 },
//   { id: "long-dress", icon: "👗", name: "Long Dress", price: 12 },
//   { id: "short-dress", icon: "👗", name: "Short Dress", price: 10 },
//   { id: "jalabiya", icon: "👘", name: "Jalabiya", price: 8 },
//   { id: "scarf", icon: "🧣", name: "Scarf", price: 3 },
// ];

// const household = [
//   { id: "double-bed-cover", icon: "🛏️", name: "Double Bed Cover", price: 20 },
//   { id: "single-bed-cover", icon: "🛏️", name: "Single Bed Cover", price: 15 },
//   { id: "double-bed-sheet", icon: "🛏️", name: "Double Bed Sheet", price: 12 },
//   { id: "single-bed-sheet", icon: "🛏️", name: "Single Bed Sheet", price: 8 },
//   { id: "double-blanket", icon: "🧸", name: "Double Blanket", price: 25 },
//   { id: "single-blanket", icon: "🧸", name: "Single Blanket", price: 18 },
// ];

// const oudProduct = {
//   id: "premium-cambodian",
//   name: "Premium Cambodian Oud",
//   image: "https://lundary.vercel.app/home/fragrance.jpg",
//   description: "Authentic Cambodian oud with rich, deep aroma",
// };

// const womensPerfumes = [
//   {
//     id: "lulwa",
//     name: "Lulwa",
//     description: "Where Sparkle Meets Scent",
//     image: "https://lundary.vercel.app/home/lulwa.jpg",
//   },
//   {
//     id: "sadaf",
//     name: "Sadaf",
//     description: "Your Unique Presence",
//     image: "https://lundary.vercel.app/home/maknoun.jpg",
//   },
// ];

// const mensPerfumes = [
//   {
//     id: "maknoun",
//     name: "Maknoun",
//     description: "The Secret of Your Allure",
//     image: "https://lundary.vercel.app/home/sadf.jpg",
//   },
//   {
//     id: "mad",
//     name: "Mad",
//     description: "A Wave of Presence That Never Fades",
//     image: "https://lundary.vercel.app/home/mad.jpg",
//   },
// ];

// const packagingOptions = [
//   {
//     id: "plastic",
//     name: "Plastic Packaging",
//     description: "Standard plastic bag packaging",
//     price: 0,
//     image: "https://lundary.vercel.app/suit-plastic.jpeg",
//   },
//   {
//     id: "fabric",
//     name: "Premium Fabric Packaging",
//     description: "Luxury fabric bag packaging - Choose your preferred color",
//     price: 10,
//     image: "https://lundary.vercel.app/home/package.jpg",
//   },
//   {
//     id: "gift",
//     name: "Luxury Gift Box",
//     description: "Elegant gift box packaging",
//     price: 4,
//     image: "https://lundary.vercel.app/home/BOX.jpeg",
//   },
// ];

// const allItems = [...mens, ...womens, ...household];
// const allPerfumes = [...womensPerfumes, ...mensPerfumes];

// const TOTAL_STEPS = 6;

// const STEAM_PRICE = 0; // 0 = shown as "Included"
// const OUD_PRICE = 8;
// const PERFUME_PRICE = 0;

// // Demo coupons (percent off). Replace with a backend check.
// const COUPONS = { AKOYA10: 10 };

// const EMPTY_GUEST = {
//   fullName: "",
//   email: "",
//   whatsapp: "+974",
//   unit: "",
//   zone: "",
//   street: "",
//   building: "",
// };

// function YesNoQuestion({ question, value, onChange }) {
//   return (
//     <div>
//       <h2 className="text-lg font-light text-neutral-600">
//         {question}
//       </h2>

//       <div className="mt-3 grid grid-cols-2 gap-4">
//         {["yes", "no"].map((opt) => (
//           <button
//             key={opt}
//             type="button"
//             onClick={() => onChange(opt)}
//             className={`rounded-lg border py-2.5 text-sm font-semibold text-neutral-900 transition-all duration-300 hover:shadow-[0_6px_16px_rgba(0,0,0,0.1)] ${
//               value === opt
//                 ? "border-[#d4af37] bg-[#fff8e1] shadow-[0_3px_10px_rgba(212,175,55,0.3)]"
//                 : "border-neutral-200 bg-white"
//             }`}
//           >
//             {opt === "yes" ? "Yes" : "No"}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }

// function ProductCard({ product, selected, onClick }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className={`w-full rounded-xl border p-3.5 text-center transition-all duration-300 hover:shadow-md ${
//         selected
//           ? "border-[#d4af37] bg-[#fffaf0] shadow-md"
//           : "border-slate-200 bg-white hover:border-[#d4af37]"
//       }`}
//     >
//       <img
//         src={product.image}
//         alt={product.name}
//         className="h-64 w-full rounded-lg object-cover"
//       />

//       <h3 className="mt-3 text-base font-semibold text-slate-800">
//         {product.name}
//       </h3>

//       <p className="mt-2 text-sm text-slate-500">
//         {product.description}
//       </p>
//     </button>
//   );
// }

// // Label + input wrapper used inside the guest popup
// function Field({ label, required, optional, error, htmlFor, children }) {
//   return (
//     <div>
//       <label
//         htmlFor={htmlFor}
//         className="mb-1.5 block text-sm font-semibold text-slate-700"
//       >
//         {label}
//         {required && <span className="ml-1 text-red-500">*</span>}
//         {optional && (
//           <span className="ml-1 font-normal text-slate-400">
//             {optional}
//           </span>
//         )}
//       </label>

//       {children}

//       {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
//     </div>
//   );
// }

// const guestInputClass = (error) =>
//   `w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition placeholder:text-slate-400 focus:border-[#d4af37] ${
//     error ? "border-red-400" : "border-slate-200"
//   }`;

// export default function BookNow() {
//   const [step, setStep] = useState(1);

//   const [service, setService] = useState(null);
//   const [cart, setCart] = useState({});

//   const [steam, setSteam] = useState("no");
//   const [oud, setOud] = useState("no");
//   const [oudType, setOudType] = useState("");
//   const [oudAllergy, setOudAllergy] = useState(false);

//   const [perfumed, setPerfumed] = useState("no");
//   const [selectedPerfume, setSelectedPerfume] = useState("");

//   // PACKAGING
//   const [packaging, setPackaging] = useState("");
//   const [fabricColor, setFabricColor] = useState("Gray Light");

//   // PERSONALIZED CARD
//   const [fromName, setFromName] = useState("");
//   const [toName, setToName] = useState("");

//   // COUPON
//   const [couponInput, setCouponInput] = useState("");
//   const [coupon, setCoupon] = useState("");
//   const [couponError, setCouponError] = useState("");

//   // GUEST ORDER POPUP
//   const [showGuest, setShowGuest] = useState(false);
//   const [guest, setGuest] = useState(EMPTY_GUEST);
//   const [guestTried, setGuestTried] = useState(false);

//   const progress = (step / TOTAL_STEPS) * 100;

//   const selectedService = serviceTypes.find(
//     (s) => s.id === service
//   );

//   const selectedPerfumeDetails = allPerfumes.find(
//     (p) => p.id === selectedPerfume
//   );

//   const selectedPackaging = packagingOptions.find(
//     (p) => p.id === packaging
//   );

//   const cartItems = allItems.filter((i) => cart[i.id]);

//   const itemsTotal = cartItems.reduce(
//     (sum, i) => sum + i.price * cart[i.id],
//     0
//   );

//   const extrasTotal =
//     (steam === "yes" ? STEAM_PRICE : 0) +
//     (oud === "yes" ? OUD_PRICE : 0) +
//     (perfumed === "yes" ? PERFUME_PRICE : 0);

//   const packagingPrice = selectedPackaging
//     ? selectedPackaging.price
//     : 0;

//   const total = itemsTotal + extrasTotal + packagingPrice;

//   const discount = coupon
//     ? Math.round((total * COUPONS[coupon]) / 100)
//     : 0;

//   const finalTotal = total - discount;

//   // Popup open: close with Escape + lock the page scroll behind it
//   useEffect(() => {
//     if (!showGuest) return;

//     const onKey = (e) => {
//       if (e.key === "Escape") setShowGuest(false);
//     };

//     const previousOverflow = document.body.style.overflow;
//     document.body.style.overflow = "hidden";

//     window.addEventListener("keydown", onKey);

//     return () => {
//       window.removeEventListener("keydown", onKey);
//       document.body.style.overflow = previousOverflow;
//     };
//   }, [showGuest]);

//   // ADD GARMENT
//   const add = (id) => {
//     setCart((c) => ({
//       ...c,
//       [id]: (c[id] || 0) + 1,
//     }));
//   };

//   // REMOVE GARMENT
//   const remove = (id) => {
//     setCart((c) => {
//       const next = { ...c };

//       if (next[id] > 1) {
//         next[id] -= 1;
//       } else {
//         delete next[id];
//       }

//       return next;
//     });
//   };

//   // REMOVE ALL
//   const removeAll = (id) => {
//     setCart((c) => {
//       const next = { ...c };
//       delete next[id];
//       return next;
//     });
//   };

//   // STEAM (no longer touches Oud data)
//   const handleSteamChange = (value) => {
//     setSteam(value);
//   };

//   // OUD (auto-selects the Oud product when "yes")
//   const handleOudChange = (value) => {
//     setOud(value);

//     if (value === "yes") {
//       setOudType(oudProduct.id);
//     } else {
//       setOudType("");
//       setOudAllergy(false);
//     }
//   };

//   // PERFUME
//   const handlePerfumeChange = (value) => {
//     setPerfumed(value);

//     if (value === "no") {
//       setSelectedPerfume("");
//     }
//   };

//   // COUPON
//   const applyCoupon = () => {
//     const code = couponInput.trim().toUpperCase();
//     if (!code) return;

//     if (COUPONS[code]) {
//       setCoupon(code);
//       setCouponError("");
//       setCouponInput("");
//     } else {
//       setCouponError("Invalid coupon code");
//     }
//   };

//   const removeCoupon = () => {
//     setCoupon("");
//     setCouponError("");
//   };

//   // RESET FORM
//   const clearService = () => {
//     setService(null);
//     setCart({});

//     setSteam("no");
//     setOud("no");
//     setOudType("");
//     setOudAllergy(false);

//     setPerfumed("no");
//     setSelectedPerfume("");

//     setPackaging("");
//     setFabricColor("Gray Light");

//     setFromName("");
//     setToName("");

//     setCouponInput("");
//     setCoupon("");
//     setCouponError("");

//     setShowGuest(false);
//     setGuest(EMPTY_GUEST);
//     setGuestTried(false);

//     setStep(1);
//   };

//   // VALIDATION
//   const oudOk = oud === "no" || (!!oudType && oudAllergy);
//   const perfumeOk = perfumed === "no" || !!selectedPerfume;

//   const canGoNext =
//     step === 1
//       ? !!service
//       : step === 2
//       ? cartItems.length > 0
//       : step === 3
//       ? oudOk
//       : step === 4
//       ? perfumeOk
//       : step === 5
//       ? !!packaging
//       : false;

//   // BOOK NOW: what is still missing
//   const missing = [];
//   if (!service) missing.push("service");
//   if (cartItems.length === 0) missing.push("garments");
//   if (oud === "yes" && !oudAllergy) missing.push("Oud allergy confirmation");
//   if (perfumed === "yes" && !selectedPerfume) missing.push("fragrance");
//   if (!packaging) missing.push("packaging");
//   if (!fromName.trim()) missing.push("your name (From)");

//   const isOrderValid = missing.length === 0;

//   // GUEST FORM VALIDATION
//   const guestErrors = {
//     fullName: guest.fullName.trim() ? "" : "Full name is required",
//     email:
//       guest.email.trim() && !/^\S+@\S+\.\S+$/.test(guest.email.trim())
//         ? "Enter a valid email address"
//         : "",
//     whatsapp: /^\+974\d{8}$/.test(guest.whatsapp)
//       ? ""
//       : "Enter 8 digits after +974",
//     zone: guest.zone.trim() ? "" : "Zone is required",
//     street: guest.street.trim() ? "" : "Street is required",
//     building: guest.building.trim() ? "" : "Building number is required",
//   };

//   const guestValid = Object.values(guestErrors).every((e) => !e);

//   const updateGuest = (key, value) =>
//     setGuest((g) => ({ ...g, [key]: value }));

//   // WhatsApp: "+974" stays fixed, only 8 digits allowed after it
//   const handleWhatsappChange = (e) => {
//     let v = e.target.value.replace(/[^\d+]/g, "");

//     if (!v.startsWith("+974")) v = "+974";

//     const digits = v.slice(4).replace(/\D/g, "").slice(0, 8);

//     updateGuest("whatsapp", `+974${digits}`);
//   };

//   // BOOK NOW -> open the guest popup
//   const handleBookNow = () => {
//     if (!isOrderValid) return;

//     setGuestTried(false);
//     setShowGuest(true);
//   };

//   // PROCEED WITH ORDER (from the popup)
//   const handleProceed = () => {
//     setGuestTried(true);

//     if (!guestValid) return;

//     const order = {
//       service: selectedService.title,
//       garments: cartItems.map((i) => ({
//         name: i.name,
//         qty: cart[i.id],
//         price: i.price,
//       })),
//       steam: steam === "yes",
//       oud: oud === "yes" ? oudProduct.name : null,
//       perfume: perfumed === "yes" ? selectedPerfumeDetails?.name : null,
//       packaging: selectedPackaging.name,
//       fabricColor: packaging === "fabric" ? fabricColor : null,
//       card: { from: fromName.trim(), to: toName.trim() || null },
//       coupon: coupon || null,
//       total: finalTotal,
//       currency: "QAR",
//       customer: {
//         fullName: guest.fullName.trim(),
//         email: guest.email.trim() || null,
//         whatsapp: guest.whatsapp,
//         address: {
//           unit: guest.unit.trim() || null,
//           zone: guest.zone.trim(),
//           street: guest.street.trim(),
//           building: guest.building.trim(),
//         },
//       },
//     };

//     // TODO: send `order` to your API here
//     console.log("Booking:", order);

//     setShowGuest(false);
//   };

//   // GARMENT ITEM
//   const renderItem = (item) => {
//     const qty = cart[item.id] || 0;

//     return (
//       <div
//         key={item.id}
//         className={`flex items-center justify-between rounded-lg border px-4 py-2.5 transition-all duration-300 hover:shadow-[0_6px_16px_rgba(0,0,0,0.08)] ${
//           qty
//             ? "border-[#d4af37] bg-[#fffaf0]"
//             : "border-neutral-200 bg-white"
//         }`}
//       >
//         <span className="flex items-center gap-2 text-sm text-neutral-900">
//           <span>{item.icon}</span>
//           {item.name}
//         </span>

//         {qty === 0 ? (
//           <button
//             type="button"
//             onClick={() => add(item.id)}
//             className="px-2 text-2xl font-light leading-none text-[#d4af37] transition hover:scale-125"
//           >
//             +
//           </button>
//         ) : (
//           <div className="flex items-center gap-2">
//             <button
//               type="button"
//               onClick={() => remove(item.id)}
//               className="flex h-7 w-7 items-center justify-center rounded-full border border-[#d4af37] text-lg text-[#d4af37] transition hover:bg-[#d4af37] hover:text-white"
//             >
//               −
//             </button>

//             <span className="w-5 text-center text-sm font-semibold">
//               {qty}
//             </span>

//             <button
//               type="button"
//               onClick={() => add(item.id)}
//               className="flex h-7 w-7 items-center justify-center rounded-full bg-[#d4af37] text-lg text-white transition hover:bg-black"
//             >
//               +
//             </button>
//           </div>
//         )}
//       </div>
//     );
//   };

//   // NEXT
//   const handleNext = () => {
//     if (!canGoNext) return;

//     setStep((current) => Math.min(TOTAL_STEPS, current + 1));
//   };

//   // BACK
//   const handleBack = () => {
//     setStep((current) => Math.max(1, current - 1));
//   };

//   // GUEST POPUP (rendered through a portal so it blurs the WHOLE page,
//   // including the navbar: max z-index so nothing can sit above it)
//   const guestPopup = (
//     <div
//       className="fixed inset-0 flex items-center justify-center bg-black/40 p-4 backdrop-blur-md"
//       style={{ zIndex: 2147483647 }}
//       onClick={() => setShowGuest(false)}
//     >
//       <div
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="guest-title"
//         onClick={(e) => e.stopPropagation()}
//         className="flex max-h-[85vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-white shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
//       >
//         {/* POPUP HEADER */}
//         <div className="flex shrink-0 items-center gap-3 bg-gradient-to-r from-[#2d2316] to-[#6b5844] px-5 py-3.5">
//           <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d4af37]">
//             <svg
//               width="22"
//               height="22"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="white"
//               strokeWidth="2"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               aria-hidden="true"
//             >
//               <circle cx="12" cy="8" r="4" />
//               <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
//             </svg>
//           </div>

//           <div className="min-w-0 flex-1">
//             <h2
//               id="guest-title"
//               className="text-base font-bold text-white sm:text-lg"
//             >
//               Guest Order Information
//             </h2>

//             <p className="mt-0.5 text-xs text-white/70">
//               Please provide your contact details to place the order
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={() => setShowGuest(false)}
//             aria-label="Close"
//             className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xl leading-none text-white/80 transition hover:bg-white/10 hover:text-white"
//           >
//             ✕
//           </button>
//         </div>

//         {/* POPUP BODY */}
//         <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">

//           {/* NAME + EMAIL */}
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

//             <Field
//               label="Full Name"
//               required
//               htmlFor="guestName"
//               error={guestTried && guestErrors.fullName}
//             >
//               <input
//                 id="guestName"
//                 type="text"
//                 value={guest.fullName}
//                 onChange={(e) => updateGuest("fullName", e.target.value)}
//                 placeholder="Enter your full name"
//                 className={guestInputClass(guestTried && guestErrors.fullName)}
//               />
//             </Field>

//             <Field
//               label="Email Address (Optional)"
//               htmlFor="guestEmail"
//               error={guestTried && guestErrors.email}
//             >
//               <input
//                 id="guestEmail"
//                 type="email"
//                 value={guest.email}
//                 onChange={(e) => updateGuest("email", e.target.value)}
//                 placeholder="your@email.com (optional)"
//                 className={guestInputClass(guestTried && guestErrors.email)}
//               />
//             </Field>

//           </div>

//           {/* WHATSAPP */}
//           <Field
//             label="WhatsApp Number"
//             required
//             htmlFor="guestWhatsapp"
//             error={guestTried && guestErrors.whatsapp}
//           >
//             <input
//               id="guestWhatsapp"
//               type="tel"
//               inputMode="numeric"
//               value={guest.whatsapp}
//               onChange={handleWhatsappChange}
//               className={guestInputClass(guestTried && guestErrors.whatsapp)}
//             />
//           </Field>

//           {/* DELIVERY ADDRESS */}
//           <div>

//             <p className="mb-2 text-sm font-semibold text-slate-700">
//               Delivery Address <span className="text-red-500">*</span>
//             </p>

//             <div className="space-y-4">

//               <Field
//                 label="Unit Number"
//                 optional="(optional)"
//                 htmlFor="guestUnit"
//               >
//                 <input
//                   id="guestUnit"
//                   type="text"
//                   value={guest.unit}
//                   onChange={(e) => updateGuest("unit", e.target.value)}
//                   placeholder="e.g., 101"
//                   className={guestInputClass(false)}
//                 />
//               </Field>

//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

//                 <Field
//                   label="Zone"
//                   required
//                   htmlFor="guestZone"
//                   error={guestTried && guestErrors.zone}
//                 >
//                   <input
//                     id="guestZone"
//                     type="text"
//                     value={guest.zone}
//                     onChange={(e) => updateGuest("zone", e.target.value)}
//                     placeholder="e.g., Zone 38"
//                     className={guestInputClass(guestTried && guestErrors.zone)}
//                   />
//                 </Field>

//                 <Field
//                   label="Street"
//                   required
//                   htmlFor="guestStreet"
//                   error={guestTried && guestErrors.street}
//                 >
//                   <input
//                     id="guestStreet"
//                     type="text"
//                     value={guest.street}
//                     onChange={(e) => updateGuest("street", e.target.value)}
//                     placeholder="e.g., Al Sadd St."
//                     className={guestInputClass(guestTried && guestErrors.street)}
//                   />
//                 </Field>

//                 <Field
//                   label="Building No."
//                   required
//                   htmlFor="guestBuilding"
//                   error={guestTried && guestErrors.building}
//                 >
//                   <input
//                     id="guestBuilding"
//                     type="text"
//                     value={guest.building}
//                     onChange={(e) => updateGuest("building", e.target.value)}
//                     placeholder="e.g., 25"
//                     className={guestInputClass(guestTried && guestErrors.building)}
//                   />
//                 </Field>

//               </div>

//             </div>

//           </div>

//           {/* BUTTONS */}
//           <div className="grid grid-cols-2 gap-3 pt-1">

//             <button
//               type="button"
//               onClick={() => setShowGuest(false)}
//               className="rounded-lg border-2 border-slate-300 bg-white py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
//             >
//               Cancel
//             </button>

//             <button
//               type="button"
//               onClick={handleProceed}
//               className="rounded-lg bg-gradient-to-r from-[#d4af37] to-[#c9a227] py-2.5 text-sm font-bold text-white shadow-[0_6px_16px_rgba(212,175,55,0.4)] transition hover:from-black hover:to-black"
//             >
//               Proceed with Order
//             </button>

//           </div>

//         </div>
//       </div>
//     </div>
//   );

//   return (
//     <section className="min-h-screen bg-gradient-to-b from-[#4a3a22] via-[#a89a88] to-[#f1eeea] px-4 pb-8 pt-28">

//       <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-[2fr_1fr] lg:items-start">

//         {/* LEFT FORM */}
//         <div className="overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_rgba(0,0,0,0.2)]">

//           {/* PROGRESS */}
//           <div className="h-1.5 w-full bg-neutral-100">
//             <div
//               className="h-full bg-[#d4af37] transition-all duration-500"
//               style={{ width: `${progress}%` }}
//             />
//           </div>

//           {/* HEADER */}
//           <div className="bg-gradient-to-r from-[#2d2316] to-[#6b5844] px-6 py-5 text-center">

//             <h1 className="text-xl font-light uppercase tracking-wide text-[#d4af37]">
//               Akoya Premium Laundry
//             </h1>

//             <p className="mt-2 text-sm text-white/90">
//               Step {step} of {TOTAL_STEPS}
//             </p>

//           </div>

//           {/* SCROLLABLE CONTENT */}
//           <div className="h-[550px] overflow-y-auto px-5 py-4 sm:px-6 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">

//             {/* STEP 1 */}
//             {step === 1 && (
//               <>
//                 <h2 className="text-lg font-light text-neutral-700">
//                   Choose Service Type:
//                 </h2>

//                 <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">

//                   {serviceTypes.map((s) => (
//                     <button
//                       key={s.id}
//                       type="button"
//                       onClick={() => setService(s.id)}
//                       className={`rounded-xl border p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
//                         service === s.id
//                           ? "border-[#d4af37] bg-[#fffaf0] shadow-md"
//                           : "border-neutral-200 bg-white"
//                       }`}
//                     >
//                       <div className="text-2xl">{s.icon}</div>

//                       <h3 className="mt-2 text-base font-semibold text-neutral-900">
//                         {s.title}
//                       </h3>

//                       <p className="mt-1 text-xs text-neutral-600">
//                         {s.desc}
//                       </p>
//                     </button>
//                   ))}

//                 </div>
//               </>
//             )}

//             {/* STEP 2 */}
//             {step === 2 && (
//               <>
//                 <h2 className="text-lg font-light text-neutral-600">
//                   What clothes are you sending us?
//                 </h2>

//                 <div className="mt-5 grid grid-cols-1 gap-x-5 gap-y-6 md:grid-cols-2">

//                   <div>
//                     <h3 className="mb-3 text-base font-semibold text-neutral-900">
//                       Men's
//                     </h3>

//                     <div className="flex flex-col gap-2">
//                       {mens.map(renderItem)}
//                     </div>
//                   </div>

//                   <div>
//                     <h3 className="mb-3 text-base font-semibold text-neutral-900">
//                       Women's
//                     </h3>

//                     <div className="flex flex-col gap-2">
//                       {womens.map(renderItem)}
//                     </div>
//                   </div>

//                   <div>
//                     <h3 className="mb-3 text-base font-semibold text-neutral-900">
//                       Household Items
//                     </h3>

//                     <div className="flex flex-col gap-2">
//                       {household.map(renderItem)}
//                     </div>
//                   </div>

//                 </div>
//               </>
//             )}

//             {/* STEP 3 - STEAM & OUD */}
//             {step === 3 && (
//               <div className="space-y-6">

//                 <YesNoQuestion
//                   question="Do you want us to steam the garments?"
//                   value={steam}
//                   onChange={handleSteamChange}
//                 />

//                 <YesNoQuestion
//                   question="Would you like your clothes to be incensed with Oud?"
//                   value={oud}
//                   onChange={handleOudChange}
//                 />

//                 {oud === "yes" && (
//                   <div>

//                     <h2 className="mb-5 text-lg font-semibold text-slate-700">
//                       Your Oud:
//                     </h2>

//                     {/* Auto-selected: no click needed */}
//                     <div className="w-full max-w-md rounded-xl border border-[#d4af37] bg-[#fffaf0] p-4 text-center shadow-md">
//                       <img
//                         src={oudProduct.image}
//                         alt={oudProduct.name}
//                         className="mx-auto h-56 w-56 object-cover"
//                       />

//                       <h3 className="mt-3 text-base font-semibold text-slate-800">
//                         {oudProduct.name}
//                       </h3>

//                       <p className="mt-2 text-sm text-slate-500">
//                         {oudProduct.description}
//                       </p>

//                       <p className="mt-2 text-xs font-semibold text-[#b8942b]">
//                         ✓ Selected
//                       </p>
//                     </div>

//                     <div className="mt-5 rounded-lg border border-blue-200 bg-blue-50 p-4">

//                       <label className="flex cursor-pointer items-start gap-3">

//                         <input
//                           type="checkbox"
//                           checked={oudAllergy}
//                           onChange={(e) => setOudAllergy(e.target.checked)}
//                           className="mt-1 h-5 w-5 accent-blue-600"
//                         />

//                         <div>
//                           <p className="text-sm font-semibold text-blue-700">
//                             I confirm that I do not have any allergy to Oud and its components.
//                           </p>

//                           <p className="mt-2 text-xs text-blue-600">
//                             This confirmation is required for your safety.
//                           </p>
//                         </div>

//                       </label>

//                     </div>
//                   </div>
//                 )}

//               </div>
//             )}

//             {/* STEP 4 - PERFUME */}
//             {step === 4 && (
//               <div className="space-y-7">

//                 <YesNoQuestion
//                   question="Would you like your clothes to be perfumed?"
//                   value={perfumed}
//                   onChange={handlePerfumeChange}
//                 />

//                 {perfumed === "yes" && (
//                   <div>

//                     <h2 className="mb-5 text-lg font-semibold text-slate-700">
//                       Choose your preferred fragrance:
//                     </h2>

//                     <div className="grid grid-cols-1 gap-7 md:grid-cols-2">

//                       {/* WOMEN */}
//                       <div>
//                         <h3 className="mb-3 border-b border-slate-200 pb-3 text-center text-base font-semibold text-[#d4af37]">
//                           Women's
//                         </h3>

//                         <div className="space-y-4">
//                           {womensPerfumes.map((perfume) => (
//                             <ProductCard
//                               key={perfume.id}
//                               product={perfume}
//                               selected={selectedPerfume === perfume.id}
//                               onClick={() => setSelectedPerfume(perfume.id)}
//                             />
//                           ))}
//                         </div>
//                       </div>

//                       {/* MEN */}
//                       <div>
//                         <h3 className="mb-3 border-b border-slate-200 pb-3 text-center text-base font-semibold text-[#d4af37]">
//                           Men's
//                         </h3>

//                         <div className="space-y-4">
//                           {mensPerfumes.map((perfume) => (
//                             <ProductCard
//                               key={perfume.id}
//                               product={perfume}
//                               selected={selectedPerfume === perfume.id}
//                               onClick={() => setSelectedPerfume(perfume.id)}
//                             />
//                           ))}
//                         </div>
//                       </div>

//                     </div>
//                   </div>
//                 )}

//               </div>
//             )}

//             {/* STEP 5 - PACKAGING */}
//             {step === 5 && (
//               <div>

//                 <h2 className="mb-7 text-lg font-light text-slate-600">
//                   How would you like us to package your garments?
//                 </h2>

//                 <div className="grid grid-cols-1 gap-7 md:grid-cols-3">

//                   {packagingOptions.map((item) => (
//                     <div
//                       key={item.id}
//                       onClick={() => setPackaging(item.id)}
//                       className={`cursor-pointer rounded-2xl border p-5 text-center transition-all duration-300 ${
//                         packaging === item.id
//                           ? "border-[#d4af37] bg-[#fffaf0] shadow-md"
//                           : "border-slate-200 bg-white hover:border-[#d4af37]"
//                       }`}
//                     >

//                       <img
//                         src={
//                           item.id === "fabric"
//                             ? fabricColor === "Gray Light"
//                               ? "/fabric-gray.png"
//                               : "/fabric-cream.png"
//                             : item.image
//                         }
//                         alt={item.name}
//                         className="mx-auto h-60 w-full object-contain"
//                       />

//                       <h3 className="mt-4 text-base font-semibold text-black">
//                         {item.name}
//                       </h3>

//                       {item.id === "fabric" && (
//                         <div className="mt-3 flex justify-center gap-3">

//                           {["Gray Light", "Cream"].map((color) => (
//                             <button
//                               key={color}
//                               type="button"
//                               onClick={(e) => {
//                                 e.stopPropagation();
//                                 setPackaging("fabric");
//                                 setFabricColor(color);
//                               }}
//                               className={`rounded-full px-4 py-2 text-xs transition ${
//                                 fabricColor === color && packaging === "fabric"
//                                   ? "bg-[#d4af37] text-white"
//                                   : "bg-slate-100 text-slate-700"
//                               }`}
//                             >
//                               {color}
//                             </button>
//                           ))}

//                         </div>
//                       )}

//                       <p className="mt-3 text-sm text-slate-600">
//                         {item.description}
//                       </p>

//                       <p
//                         className={`mt-4 text-sm font-semibold ${
//                           item.price === 0
//                             ? "text-green-600"
//                             : "text-[#d4af37]"
//                         }`}
//                       >
//                         {item.price === 0
//                           ? "Free"
//                           : `+${item.price} QAR`}
//                       </p>

//                     </div>
//                   ))}

//                 </div>
//               </div>
//             )}

//             {/* STEP 6 - PERSONALIZED CARD */}
//             {step === 6 && (
//               <div className="space-y-4">

//                 <h2 className="text-lg font-light text-slate-600">
//                   Want to include a personalized card?
//                 </h2>

//                 {/* FROM */}
//                 <div>

//                   <label className="mb-2 block text-base font-semibold text-neutral-900">
//                     From <span className="text-red-500">*</span>
//                   </label>

//                   <input
//                     type="text"
//                     value={fromName}
//                     onChange={(e) => setFromName(e.target.value)}
//                     placeholder="Your name (required)*"
//                     className={`w-full rounded-lg border px-4 py-3 text-base outline-none transition ${
//                       fromName.trim()
//                         ? "border-slate-300 focus:border-[#d4af37]"
//                         : "border-red-400 focus:border-red-500"
//                     }`}
//                   />

//                   {!fromName.trim() && (
//                     <p className="mt-2 text-sm text-red-500">
//                       This field is required
//                     </p>
//                   )}

//                 </div>

//                 {/* TO */}
//                 <div>

//                   <label className="mb-2 block text-base font-semibold text-neutral-900">
//                     To <span className="font-normal text-neutral-500">(optional)</span>
//                   </label>

//                   <input
//                     type="text"
//                     value={toName}
//                     onChange={(e) => setToName(e.target.value)}
//                     placeholder="Recipient's name (optional)"
//                     className="w-full rounded-lg border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-[#d4af37]"
//                   />

//                 </div>

//               </div>
//             )}

//           </div>

//           {/* FIXED FOOTER */}
//           <div className="flex items-center justify-between border-t border-neutral-100 bg-neutral-50 px-5 py-4">

//             <button
//               type="button"
//               onClick={handleBack}
//               disabled={step === 1}
//               className="rounded-lg border border-slate-300 px-7 py-3 text-sm font-semibold text-neutral-900 transition hover:bg-neutral-200 disabled:invisible"
//             >
//               Back
//             </button>

//             {/* HIDE NEXT ON STEP 6 */}
//             {step !== TOTAL_STEPS && (
//               <button
//                 type="button"
//                 onClick={handleNext}
//                 disabled={!canGoNext}
//                 className="rounded-lg bg-[#d4af37] px-7 py-3 text-sm font-semibold text-neutral-900 shadow-md transition hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:bg-neutral-300 disabled:text-neutral-600"
//               >
//                 Next
//               </button>
//             )}

//           </div>

//         </div>

//         {/* RIGHT - ORDER SUMMARY */}
//         <aside className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_rgba(0,0,0,0.2)] lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)]">

//           <div className="shrink-0 border-b border-neutral-100 px-5 py-4 text-center">

//             <h2 className="text-lg font-bold text-[#d4af37]">
//               📜 Order Summary
//             </h2>

//           </div>

//           {/* Only this list scrolls. Coupon + Final Price below always stay visible */}
//           <div className="max-h-[40vh] min-h-0 flex-1 overflow-y-auto px-5 py-3 text-sm text-neutral-700 lg:max-h-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">

//             {selectedService ? (
//               <>

//                 {/* SERVICE */}
//                 <div className="flex items-center justify-between border-b border-neutral-900 pb-2.5">

//                   <span className="font-bold text-neutral-900">
//                     Service Type:
//                   </span>

//                   <span className="flex items-center gap-2 text-sm text-neutral-900">

//                     <span>{selectedService.icon}</span>
//                     {selectedService.title}

//                     <button
//                       type="button"
//                       onClick={clearService}
//                       className="ml-1 text-red-500 transition hover:scale-125"
//                     >
//                       ✕
//                     </button>

//                   </span>

//                 </div>

//                 {/* GARMENTS */}
//                 {cartItems.length > 0 && (
//                   <div className="mt-3">

//                     <h3 className="mb-2 text-sm font-bold text-neutral-900">
//                       Garments:
//                     </h3>

//                     <div className="space-y-2">

//                       {cartItems.map((i) => (
//                         <div
//                           key={i.id}
//                           className="rounded-lg bg-slate-50 px-3 py-2.5"
//                         >

//                           <div className="flex items-start justify-between">

//                             <span className="text-sm font-semibold text-neutral-900">
//                               {i.name}
//                             </span>

//                             <button
//                               type="button"
//                               onClick={() => removeAll(i.id)}
//                               className="text-xs text-red-500"
//                             >
//                               ✕
//                             </button>

//                           </div>

//                           <div className="mt-2 flex items-center justify-between">

//                             <div className="flex items-center gap-2">

//                               <button
//                                 type="button"
//                                 onClick={() => remove(i.id)}
//                                 className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-200 font-bold"
//                               >
//                                 -
//                               </button>

//                               <span className="w-5 text-center font-semibold">
//                                 {cart[i.id]}
//                               </span>

//                               <button
//                                 type="button"
//                                 onClick={() => add(i.id)}
//                                 className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-200 font-bold"
//                               >
//                                 +
//                               </button>

//                             </div>

//                             <span className="font-semibold text-neutral-900">
//                               {i.price * cart[i.id]} QAR
//                             </span>

//                           </div>

//                         </div>
//                       ))}

//                     </div>

//                     <div className="mt-3 border-b border-neutral-900" />

//                   </div>
//                 )}

//                 {/* STEAM FINISHING */}
//                 {steam === "yes" && (
//                   <div className="flex items-center justify-between border-b border-neutral-900 py-2.5">

//                     <span className="text-neutral-900">
//                       Steam Finishing:
//                     </span>

//                     <span className="flex items-center gap-2">

//                       <span
//                         className={`font-semibold ${
//                           STEAM_PRICE === 0
//                             ? "text-green-600"
//                             : "text-neutral-900"
//                         }`}
//                       >
//                         {STEAM_PRICE === 0
//                           ? "Included"
//                           : `+${STEAM_PRICE} QAR`}
//                       </span>

//                       <button
//                         type="button"
//                         onClick={() => handleSteamChange("no")}
//                         className="text-red-500 transition hover:scale-125"
//                       >
//                         ✕
//                       </button>

//                     </span>

//                   </div>
//                 )}

//                 {/* INCENSE (OUD) */}
//                 {oud === "yes" && (
//                   <div className="flex items-center justify-between border-b border-neutral-900 py-2.5">

//                     <span className="text-neutral-900">
//                       Incense
//                     </span>

//                     <span className="flex items-center gap-2">

//                       <span
//                         className={`font-semibold ${
//                           OUD_PRICE === 0
//                             ? "text-green-600"
//                             : "text-neutral-900"
//                         }`}
//                       >
//                         {OUD_PRICE === 0
//                           ? "Included"
//                           : `+${OUD_PRICE} QAR`}
//                       </span>

//                       <button
//                         type="button"
//                         onClick={() => handleOudChange("no")}
//                         className="text-red-500 transition hover:scale-125"
//                       >
//                         ✕
//                       </button>

//                     </span>

//                   </div>
//                 )}

//                 {/* PERFUME */}
//                 {perfumed === "yes" && (
//                   <div className="flex items-center justify-between border-b border-neutral-900 py-2.5">

//                     <span className="text-neutral-900">
//                       Perfume
//                       {selectedPerfumeDetails && (
//                         <span className="ml-1 text-xs text-neutral-500">
//                           ({selectedPerfumeDetails.name})
//                         </span>
//                       )}
//                     </span>

//                     <span className="flex items-center gap-2">

//                       <span
//                         className={`font-semibold ${
//                           PERFUME_PRICE === 0
//                             ? "text-green-600"
//                             : "text-neutral-900"
//                         }`}
//                       >
//                         {PERFUME_PRICE === 0
//                           ? "Included"
//                           : `+${PERFUME_PRICE} QAR`}
//                       </span>

//                       <button
//                         type="button"
//                         onClick={() => handlePerfumeChange("no")}
//                         className="text-red-500 transition hover:scale-125"
//                       >
//                         ✕
//                       </button>

//                     </span>

//                   </div>
//                 )}

//                 {/* PACKAGING */}
//                 {selectedPackaging && (
//                   <div className="flex items-center justify-between border-b border-neutral-900 py-2.5">

//                     <span className="text-neutral-900">
//                       {selectedPackaging.name}
//                       {packaging === "fabric" && (
//                         <span className="ml-1 text-xs text-neutral-500">
//                           ({fabricColor})
//                         </span>
//                       )}
//                     </span>

//                     <span className="flex items-center gap-2">

//                       <span
//                         className={`font-semibold ${
//                           packagingPrice === 0
//                             ? "text-green-600"
//                             : "text-neutral-900"
//                         }`}
//                       >
//                         {packagingPrice === 0
//                           ? "Free"
//                           : `+${packagingPrice} QAR`}
//                       </span>

//                       <button
//                         type="button"
//                         onClick={() => setPackaging("")}
//                         className="text-red-500 transition hover:scale-125"
//                       >
//                         ✕
//                       </button>

//                     </span>

//                   </div>
//                 )}

//                 {/* PERSONALIZED CARD SUMMARY */}
//                 {(fromName.trim() || toName.trim()) && (
//                   <div className="border-b border-neutral-100 py-3">

//                     <h3 className="mb-2 text-sm font-bold text-slate-700">
//                       Personalized Card:
//                     </h3>

//                     {fromName.trim() && (
//                       <p className="text-xs text-slate-600">
//                         From: {fromName}
//                       </p>
//                     )}

//                     {toName.trim() && (
//                       <p className="mt-1 text-xs text-slate-600">
//                         To (optional): {toName}
//                       </p>
//                     )}

//                   </div>
//                 )}

//               </>
//             ) : (
//               <p className="py-2 text-neutral-500">
//                 No service selected yet
//               </p>
//             )}

//           </div>

//           {/* COUPON + FINAL PRICE + BOOK NOW */}
//           <div className="shrink-0 border-t border-neutral-100 bg-neutral-50 px-5 py-5">

//             <div className="flex gap-2">

//               <input
//                 type="text"
//                 value={couponInput}
//                 onChange={(e) => {
//                   setCouponInput(e.target.value);
//                   setCouponError("");
//                 }}
//                 onKeyDown={(e) => e.key === "Enter" && applyCoupon()}
//                 placeholder="Enter coupon code"
//                 className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-[#d4af37]"
//               />

//               <button
//                 type="button"
//                 onClick={applyCoupon}
//                 disabled={!couponInput.trim()}
//                 className="whitespace-nowrap rounded-lg bg-[#d4af37] px-3 py-2 text-sm font-semibold text-white transition hover:bg-black disabled:cursor-not-allowed disabled:bg-[#d4af37]/50 disabled:hover:bg-[#d4af37]/50"
//               >
//                 Apply Coupon
//               </button>

//             </div>

//             {couponError && (
//               <p className="mt-2 text-xs text-red-500">
//                 {couponError}
//               </p>
//             )}

//             {coupon && (
//               <div className="mt-3 flex items-center justify-between text-sm">

//                 <span className="font-semibold text-green-600">
//                   {coupon} applied (-{discount} QAR)
//                 </span>

//                 <button
//                   type="button"
//                   onClick={removeCoupon}
//                   className="text-red-500 transition hover:scale-125"
//                 >
//                   ✕
//                 </button>

//               </div>
//             )}

//             <div className="mt-4 flex items-center justify-between">

//               <span className="text-lg font-bold text-slate-700">
//                 Final Price
//               </span>

//               <span className="text-lg font-bold text-[#d4af37]">
//                 {finalTotal} QAR
//               </span>

//             </div>

//             {/* BOOK NOW: only appears once the whole form is filled */}
//             {isOrderValid && (
//               <button
//                 type="button"
//                 onClick={handleBookNow}
//                 className="mt-3 w-full rounded-lg bg-[#d4af37] py-3.5 text-sm font-bold text-white shadow-[0_6px_16px_rgba(212,175,55,0.4)] transition hover:bg-black"
//               >
//                 Book Now
//               </button>
//             )}

//             {/* Hint while the form is still incomplete */}
//             {selectedService && !isOrderValid && (
//               <p className="mt-3 text-center text-xs text-neutral-500">
//                 Still needed: {missing.join(", ")}
//               </p>
//             )}

//           </div>

//         </aside>

//       </div>

//       {/* GUEST POPUP: portal to <body> so the blur covers navbar + whole page */}
//       {showGuest &&
//         typeof document !== "undefined" &&
//         createPortal(guestPopup, document.body)}

//     </section>
//   );
// }





import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

const serviceTypes = [
  {
    id: "washing-ironing",
    icon: "👕",
    title: "Washing & Ironing",
    desc: "Complete washing with ironing",
  },
  {
    id: "washing-perfume",
    icon: "✨",
    title: "Washing, Ironing, and Perfume Services",
    desc: "Complete washing with ironing and perfume services",
  },
  {
    id: "dry-clean",
    icon: "👔",
    title: "Dry Clean",
    desc: "Professional dry cleaning",
  },
];

const mens = [
  { id: "thobe", icon: "🥼", name: "Thobe", price: 5 },
  { id: "bisht", icon: "🧥", name: "Bisht", price: 25 },
  { id: "mens-suit", icon: "🤵", name: "Men's Suit", price: 18 },
  { id: "ghutra", icon: "👳", name: "Ghutra", price: 3 },
  { id: "shirt", icon: "👕", name: "Shirt", price: 5 },
  { id: "vest", icon: "🦺", name: "Vest", price: 4 },
  { id: "coat", icon: "🧥", name: "Coat", price: 15 },
  { id: "pajamas", icon: "🩳", name: "Pajamas", price: 3 },
  { id: "military", icon: "🎖️", name: "Military Uniform", price: 10 },
  { id: "overalls", icon: "👷", name: "Overalls", price: 8 },
  { id: "lab-coat", icon: "🥼", name: "Lab Coat", price: 6 },
];

const womens = [
  { id: "abaya", icon: "🧕", name: "Abaya", price: 8 },
  { id: "long-dress", icon: "👗", name: "Long Dress", price: 12 },
  { id: "short-dress", icon: "👗", name: "Short Dress", price: 10 },
  { id: "jalabiya", icon: "👘", name: "Jalabiya", price: 8 },
  { id: "scarf", icon: "🧣", name: "Scarf", price: 3 },
];

const household = [
  { id: "double-bed-cover", icon: "🛏️", name: "Double Bed Cover", price: 20 },
  { id: "single-bed-cover", icon: "🛏️", name: "Single Bed Cover", price: 15 },
  { id: "double-bed-sheet", icon: "🛏️", name: "Double Bed Sheet", price: 12 },
  { id: "single-bed-sheet", icon: "🛏️", name: "Single Bed Sheet", price: 8 },
  { id: "double-blanket", icon: "🧸", name: "Double Blanket", price: 25 },
  { id: "single-blanket", icon: "🧸", name: "Single Blanket", price: 18 },
];

const oudProduct = {
  id: "premium-cambodian",
  name: "Premium Cambodian Oud",
  image: "https://lundary.vercel.app/home/fragrance.jpg",
  description: "Authentic Cambodian oud with rich, deep aroma",
};

const womensPerfumes = [
  {
    id: "lulwa",
    name: "Lulwa",
    description: "Where Sparkle Meets Scent",
    image: "https://lundary.vercel.app/home/lulwa.jpg",
  },
  {
    id: "sadaf",
    name: "Sadaf",
    description: "Your Unique Presence",
    image: "https://lundary.vercel.app/home/maknoun.jpg",
  },
];

const mensPerfumes = [
  {
    id: "maknoun",
    name: "Maknoun",
    description: "The Secret of Your Allure",
    image: "https://lundary.vercel.app/home/sadf.jpg",
  },
  {
    id: "mad",
    name: "Mad",
    description: "A Wave of Presence That Never Fades",
    image: "https://lundary.vercel.app/home/mad.jpg",
  },
];

const packagingOptions = [
  {
    id: "plastic",
    name: "Plastic Packaging",
    description: "Standard plastic bag packaging",
    price: 0,
    image: "https://lundary.vercel.app/suit-plastic.jpeg",
  },
  {
    id: "fabric",
    name: "Premium Fabric Packaging",
    description: "Luxury fabric bag packaging - Choose your preferred color",
    price: 10,
    image: "https://lundary.vercel.app/home/package.jpg",
  },
  {
    id: "gift",
    name: "Luxury Gift Box",
    description: "Elegant gift box packaging",
    price: 4,
    image: "https://lundary.vercel.app/home/BOX.jpeg",
  },
];

const allItems = [...mens, ...womens, ...household];
const allPerfumes = [...womensPerfumes, ...mensPerfumes];

const TOTAL_STEPS = 6;

const STEAM_PRICE = 0; // 0 = shown as "Included"
const OUD_PRICE = 8;
const PERFUME_PRICE = 0;

// Demo coupons (percent off). Replace with a backend check.
const COUPONS = { AKOYA10: 10 };

// Put your backend endpoint here, e.g. "/api/orders".
// While it is empty, the order is simulated (1.8s delay, then success).
const ORDER_API_URL = "";

const EMPTY_GUEST = {
  fullName: "",
  email: "",
  whatsapp: "+974",
  unit: "",
  zone: "",
  street: "",
  building: "",
};

// Keep digits only (also cleans pasted text) and limit the length
const onlyDigits = (value, max) => value.replace(/\D/g, "").slice(0, max);

// Sends the order to your API (or simulates it when no URL is set)
const submitOrder = async (order) => {
  if (!ORDER_API_URL) {
    await new Promise((resolve) => setTimeout(resolve, 1800));

    return {
      orderId: `AKY-${Date.now().toString().slice(-6)}`,
    };
  }

  const res = await fetch(ORDER_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order),
  });

  if (!res.ok) throw new Error("Server error");

  const data = await res.json().catch(() => ({}));

  return {
    orderId: data.orderId || `AKY-${Date.now().toString().slice(-6)}`,
  };
};

function YesNoQuestion({ question, value, onChange }) {
  return (
    <div>
      <h2 className="text-lg font-light text-neutral-600">
        {question}
      </h2>

      <div className="mt-3 grid grid-cols-2 gap-4">
        {["yes", "no"].map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`rounded-lg border py-2.5 text-sm font-semibold text-neutral-900 transition-all duration-300 hover:shadow-[0_6px_16px_rgba(0,0,0,0.1)] ${
              value === opt
                ? "border-[#d4af37] bg-[#fff8e1] shadow-[0_3px_10px_rgba(212,175,55,0.3)]"
                : "border-neutral-200 bg-white"
            }`}
          >
            {opt === "yes" ? "Yes" : "No"}
          </button>
        ))}
      </div>
    </div>
  );
}

function ProductCard({ product, selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-xl border p-3.5 text-center transition-all duration-300 hover:shadow-md ${
        selected
          ? "border-[#d4af37] bg-[#fffaf0] shadow-md"
          : "border-slate-200 bg-white hover:border-[#d4af37]"
      }`}
    >
      <img
        src={product.image}
        alt={product.name}
        className="h-64 w-full rounded-lg object-cover"
      />

      <h3 className="mt-3 text-base font-semibold text-slate-800">
        {product.name}
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        {product.description}
      </p>
    </button>
  );
}

// Label + input wrapper used inside the guest popup
function Field({ label, required, optional, error, htmlFor, children }) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-sm font-semibold text-slate-700"
      >
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
        {optional && (
          <span className="ml-1 font-normal text-slate-400">
            {optional}
          </span>
        )}
      </label>

      {children}

      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

const guestInputClass = (error) =>
  `w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition placeholder:text-slate-400 focus:border-[#d4af37] ${
    error ? "border-red-400" : "border-slate-200"
  }`;

export default function BookNow() {
  const [step, setStep] = useState(1);

  const [service, setService] = useState(null);
  const [cart, setCart] = useState({});

  const [steam, setSteam] = useState("no");
  const [oud, setOud] = useState("no");
  const [oudType, setOudType] = useState("");
  const [oudAllergy, setOudAllergy] = useState(false);

  const [perfumed, setPerfumed] = useState("no");
  const [selectedPerfume, setSelectedPerfume] = useState("");

  // PACKAGING
  const [packaging, setPackaging] = useState("");
  const [fabricColor, setFabricColor] = useState("Gray Light");

  // PERSONALIZED CARD
  const [fromName, setFromName] = useState("");
  const [toName, setToName] = useState("");

  // COUPON
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState("");
  const [couponError, setCouponError] = useState("");

  // GUEST ORDER POPUP
  const [showGuest, setShowGuest] = useState(false);
  const [guest, setGuest] = useState(EMPTY_GUEST);
  const [guestTried, setGuestTried] = useState(false);

  // ORDER PROCESSING: "idle" | "processing" | "success" | "error"
  const [orderStatus, setOrderStatus] = useState("idle");
  const [orderResult, setOrderResult] = useState(null);
  const [orderError, setOrderError] = useState("");

  const isProcessing = orderStatus === "processing";

  const progress = (step / TOTAL_STEPS) * 100;

  const selectedService = serviceTypes.find(
    (s) => s.id === service
  );

  const selectedPerfumeDetails = allPerfumes.find(
    (p) => p.id === selectedPerfume
  );

  const selectedPackaging = packagingOptions.find(
    (p) => p.id === packaging
  );

  const cartItems = allItems.filter((i) => cart[i.id]);

  const itemsTotal = cartItems.reduce(
    (sum, i) => sum + i.price * cart[i.id],
    0
  );

  const extrasTotal =
    (steam === "yes" ? STEAM_PRICE : 0) +
    (oud === "yes" ? OUD_PRICE : 0) +
    (perfumed === "yes" ? PERFUME_PRICE : 0);

  const packagingPrice = selectedPackaging
    ? selectedPackaging.price
    : 0;

  const total = itemsTotal + extrasTotal + packagingPrice;

  const discount = coupon
    ? Math.round((total * COUPONS[coupon]) / 100)
    : 0;

  const finalTotal = total - discount;

  // Popup open: close with Escape (not while processing) + lock page scroll
  useEffect(() => {
    if (!showGuest) return;

    const onKey = (e) => {
      if (e.key === "Escape" && !isProcessing) setShowGuest(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [showGuest, isProcessing]);

  // ADD GARMENT
  const add = (id) => {
    setCart((c) => ({
      ...c,
      [id]: (c[id] || 0) + 1,
    }));
  };

  // REMOVE GARMENT
  const remove = (id) => {
    setCart((c) => {
      const next = { ...c };

      if (next[id] > 1) {
        next[id] -= 1;
      } else {
        delete next[id];
      }

      return next;
    });
  };

  // REMOVE ALL
  const removeAll = (id) => {
    setCart((c) => {
      const next = { ...c };
      delete next[id];
      return next;
    });
  };

  // STEAM (no longer touches Oud data)
  const handleSteamChange = (value) => {
    setSteam(value);
  };

  // OUD (auto-selects the Oud product when "yes")
  const handleOudChange = (value) => {
    setOud(value);

    if (value === "yes") {
      setOudType(oudProduct.id);
    } else {
      setOudType("");
      setOudAllergy(false);
    }
  };

  // PERFUME
  const handlePerfumeChange = (value) => {
    setPerfumed(value);

    if (value === "no") {
      setSelectedPerfume("");
    }
  };

  // COUPON
  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;

    if (COUPONS[code]) {
      setCoupon(code);
      setCouponError("");
      setCouponInput("");
    } else {
      setCouponError("Invalid coupon code");
    }
  };

  const removeCoupon = () => {
    setCoupon("");
    setCouponError("");
  };

  // RESET FORM
  const clearService = () => {
    setService(null);
    setCart({});

    setSteam("no");
    setOud("no");
    setOudType("");
    setOudAllergy(false);

    setPerfumed("no");
    setSelectedPerfume("");

    setPackaging("");
    setFabricColor("Gray Light");

    setFromName("");
    setToName("");

    setCouponInput("");
    setCoupon("");
    setCouponError("");

    setShowGuest(false);
    setGuest(EMPTY_GUEST);
    setGuestTried(false);

    setOrderStatus("idle");
    setOrderResult(null);
    setOrderError("");

    setStep(1);
  };

  // VALIDATION
  const oudOk = oud === "no" || (!!oudType && oudAllergy);
  const perfumeOk = perfumed === "no" || !!selectedPerfume;

  const canGoNext =
    step === 1
      ? !!service
      : step === 2
      ? cartItems.length > 0
      : step === 3
      ? oudOk
      : step === 4
      ? perfumeOk
      : step === 5
      ? !!packaging
      : false;

  // BOOK NOW: what is still missing
  const missing = [];
  if (!service) missing.push("service");
  if (cartItems.length === 0) missing.push("garments");
  if (oud === "yes" && !oudAllergy) missing.push("Oud allergy confirmation");
  if (perfumed === "yes" && !selectedPerfume) missing.push("fragrance");
  if (!packaging) missing.push("packaging");
  if (!fromName.trim()) missing.push("your name (From)");

  const isOrderValid = missing.length === 0;

  // GUEST FORM VALIDATION
  const guestErrors = {
    fullName: guest.fullName.trim() ? "" : "Full name is required",
    email:
      guest.email.trim() && !/^\S+@\S+\.\S+$/.test(guest.email.trim())
        ? "Enter a valid email address"
        : "",
    whatsapp: /^\+974\d{8}$/.test(guest.whatsapp)
      ? ""
      : "Enter 8 digits after +974",
    unit: "", // optional, digits only (enforced while typing)
    zone: /^\d+$/.test(guest.zone) ? "" : "Zone is required (numbers only)",
    street: guest.street.trim() ? "" : "Street is required",
    building: /^\d+$/.test(guest.building)
      ? ""
      : "Building number is required (numbers only)",
  };

  const guestValid = Object.values(guestErrors).every((e) => !e);

  const updateGuest = (key, value) =>
    setGuest((g) => ({ ...g, [key]: value }));

  // WhatsApp: "+974" stays fixed, only 8 digits allowed after it
  const handleWhatsappChange = (e) => {
    let v = e.target.value.replace(/[^\d+]/g, "");

    if (!v.startsWith("+974")) v = "+974";

    const digits = v.slice(4).replace(/\D/g, "").slice(0, 8);

    updateGuest("whatsapp", `+974${digits}`);
  };

  // BOOK NOW -> open the guest popup
  const handleBookNow = () => {
    if (!isOrderValid) return;

    setGuestTried(false);
    setOrderStatus("idle");
    setOrderError("");
    setShowGuest(true);
  };

  // PROCEED WITH ORDER (from the popup)
  const handleProceed = async () => {
    if (isProcessing) return;

    setGuestTried(true);

    if (!guestValid) return;

    const order = {
      service: selectedService.title,
      garments: cartItems.map((i) => ({
        name: i.name,
        qty: cart[i.id],
        price: i.price,
      })),
      steam: steam === "yes",
      oud: oud === "yes" ? oudProduct.name : null,
      perfume: perfumed === "yes" ? selectedPerfumeDetails?.name : null,
      packaging: selectedPackaging.name,
      fabricColor: packaging === "fabric" ? fabricColor : null,
      card: { from: fromName.trim(), to: toName.trim() || null },
      coupon: coupon || null,
      total: finalTotal,
      currency: "QAR",
      customer: {
        fullName: guest.fullName.trim(),
        email: guest.email.trim() || null,
        whatsapp: guest.whatsapp,
        address: {
          unit: guest.unit || null,
          zone: guest.zone,
          street: guest.street.trim(),
          building: guest.building,
        },
      },
    };

    setOrderStatus("processing");
    setOrderError("");

    try {
      const result = await submitOrder(order);

      setOrderResult({
        orderId: result.orderId,
        total: finalTotal,
        name: guest.fullName.trim(),
      });
      setOrderStatus("success");
    } catch (err) {
      console.error("Order failed:", err);
      setOrderError("Something went wrong while placing your order. Please try again.");
      setOrderStatus("error");
    }
  };

  // Close the popup (blocked while the order is being processed)
  const closeGuest = () => {
    if (isProcessing) return;

    if (orderStatus === "success") {
      clearService();
      return;
    }

    setShowGuest(false);
    setOrderStatus("idle");
    setOrderError("");
  };

  // GARMENT ITEM
  const renderItem = (item) => {
    const qty = cart[item.id] || 0;

    return (
      <div
        key={item.id}
        className={`flex items-center justify-between rounded-lg border px-4 py-2.5 transition-all duration-300 hover:shadow-[0_6px_16px_rgba(0,0,0,0.08)] ${
          qty
            ? "border-[#d4af37] bg-[#fffaf0]"
            : "border-neutral-200 bg-white"
        }`}
      >
        <span className="flex items-center gap-2 text-sm text-neutral-900">
          <span>{item.icon}</span>
          {item.name}
        </span>

        {qty === 0 ? (
          <button
            type="button"
            onClick={() => add(item.id)}
            className="px-2 text-2xl font-light leading-none text-[#d4af37] transition hover:scale-125"
          >
            +
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => remove(item.id)}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#d4af37] text-lg text-[#d4af37] transition hover:bg-[#d4af37] hover:text-white"
            >
              −
            </button>

            <span className="w-5 text-center text-sm font-semibold">
              {qty}
            </span>

            <button
              type="button"
              onClick={() => add(item.id)}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#d4af37] text-lg text-white transition hover:bg-black"
            >
              +
            </button>
          </div>
        )}
      </div>
    );
  };

  // NEXT
  const handleNext = () => {
    if (!canGoNext) return;

    setStep((current) => Math.min(TOTAL_STEPS, current + 1));
  };

  // BACK
  const handleBack = () => {
    setStep((current) => Math.max(1, current - 1));
  };

  // GUEST POPUP (rendered through a portal so it blurs the WHOLE page,
  // including the navbar: max z-index so nothing can sit above it)
  const guestPopup = (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black/40 p-4 backdrop-blur-md"
      style={{ zIndex: 2147483647 }}
      onClick={closeGuest}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="guest-title"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[85vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-white shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
      >
        {/* POPUP HEADER */}
        <div className="flex shrink-0 items-center gap-3 bg-gradient-to-r from-[#2d2316] to-[#6b5844] px-5 py-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d4af37]">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
            </svg>
          </div>

          <div className="min-w-0 flex-1">
            <h2
              id="guest-title"
              className="text-base font-bold text-white sm:text-lg"
            >
              {orderStatus === "success"
                ? "Order Placed"
                : isProcessing
                ? "Processing Your Order"
                : "Guest Order Information"}
            </h2>

            <p className="mt-0.5 text-xs text-white/70">
              {orderStatus === "success"
                ? "Thank you for choosing Akoya Premium Laundry"
                : isProcessing
                ? "Please wait, do not close this window"
                : "Please provide your contact details to place the order"}
            </p>
          </div>

          {!isProcessing && (
            <button
              type="button"
              onClick={closeGuest}
              aria-label="Close"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xl leading-none text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>
          )}
        </div>

        {/* PROCESSING VIEW */}
        {isProcessing && (
          <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <div className="h-14 w-14 animate-spin rounded-full border-4 border-slate-200 border-t-[#d4af37]" />

            <p className="mt-6 text-base font-semibold text-slate-700">
              Placing your order...
            </p>

            <p className="mt-1 text-sm text-slate-500">
              This will only take a moment.
            </p>
          </div>
        )}

        {/* SUCCESS VIEW */}
        {orderStatus === "success" && orderResult && (
          <div className="flex flex-col items-center px-6 py-10 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <svg
                width="34"
                height="34"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#16a34a"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <h3 className="mt-5 text-lg font-bold text-slate-800">
              Thank you, {orderResult.name}!
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Your order has been received and is being processed.
            </p>

            <div className="mt-6 w-full rounded-xl border border-[#d4af37] bg-[#fffaf0] p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Order ID</span>
                <span className="font-bold text-slate-800">
                  {orderResult.orderId}
                </span>
              </div>

              <div className="mt-2 flex items-center justify-between text-sm">
                <span className="text-slate-600">Total</span>
                <span className="font-bold text-[#b8942b]">
                  {orderResult.total} QAR
                </span>
              </div>
            </div>

            <p className="mt-4 text-xs text-slate-500">
              We will contact you on WhatsApp to confirm pickup details.
            </p>

            <button
              type="button"
              onClick={closeGuest}
              className="mt-6 w-full rounded-lg bg-gradient-to-r from-[#d4af37] to-[#c9a227] py-2.5 text-sm font-bold text-white shadow-[0_6px_16px_rgba(212,175,55,0.4)] transition hover:from-black hover:to-black"
            >
              Done
            </button>
          </div>
        )}

        {/* FORM VIEW (idle + error) */}
        {(orderStatus === "idle" || orderStatus === "error") && (
          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">

            {/* ORDER ERROR */}
            {orderStatus === "error" && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {orderError}
              </div>
            )}

            {/* NAME + EMAIL */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <Field
                label="Full Name"
                required
                htmlFor="guestName"
                error={guestTried && guestErrors.fullName}
              >
                <input
                  id="guestName"
                  type="text"
                  value={guest.fullName}
                  onChange={(e) => updateGuest("fullName", e.target.value)}
                  placeholder="Enter your full name"
                  className={guestInputClass(guestTried && guestErrors.fullName)}
                />
              </Field>

              <Field
                label="Email Address (Optional)"
                htmlFor="guestEmail"
                error={guestTried && guestErrors.email}
              >
                <input
                  id="guestEmail"
                  type="email"
                  value={guest.email}
                  onChange={(e) => updateGuest("email", e.target.value)}
                  placeholder="your@email.com (optional)"
                  className={guestInputClass(guestTried && guestErrors.email)}
                />
              </Field>

            </div>

            {/* WHATSAPP */}
            <Field
              label="WhatsApp Number"
              required
              htmlFor="guestWhatsapp"
              error={guestTried && guestErrors.whatsapp}
            >
              <input
                id="guestWhatsapp"
                type="tel"
                inputMode="numeric"
                value={guest.whatsapp}
                onChange={handleWhatsappChange}
                className={guestInputClass(guestTried && guestErrors.whatsapp)}
              />
            </Field>

            {/* DELIVERY ADDRESS */}
            <div>

              <p className="mb-2 text-sm font-semibold text-slate-700">
                Delivery Address <span className="text-red-500">*</span>
              </p>

              <div className="space-y-4">

                {/* UNIT: numbers only */}
                <Field
                  label="Unit Number"
                  optional="(optional)"
                  htmlFor="guestUnit"
                >
                  <input
                    id="guestUnit"
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={guest.unit}
                    onChange={(e) =>
                      updateGuest("unit", onlyDigits(e.target.value, 4))
                    }
                    placeholder="e.g., 101"
                    className={guestInputClass(false)}
                  />
                </Field>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                  {/* ZONE: numbers only */}
                  <Field
                    label="Zone"
                    required
                    htmlFor="guestZone"
                    error={guestTried && guestErrors.zone}
                  >
                    <input
                      id="guestZone"
                      type="text"
                      inputMode="numeric"
                      maxLength={3}
                      value={guest.zone}
                      onChange={(e) =>
                        updateGuest("zone", onlyDigits(e.target.value, 3))
                      }
                      placeholder="e.g., 38"
                      className={guestInputClass(guestTried && guestErrors.zone)}
                    />
                  </Field>

                  {/* STREET: text */}
                  <Field
                    label="Street"
                    required
                    htmlFor="guestStreet"
                    error={guestTried && guestErrors.street}
                  >
                    <input
                      id="guestStreet"
                      type="text"
                      value={guest.street}
                      onChange={(e) => updateGuest("street", e.target.value)}
                      placeholder="e.g., Al Sadd St."
                      className={guestInputClass(guestTried && guestErrors.street)}
                    />
                  </Field>

                  {/* BUILDING: numbers only */}
                  <Field
                    label="Building No."
                    required
                    htmlFor="guestBuilding"
                    error={guestTried && guestErrors.building}
                  >
                    <input
                      id="guestBuilding"
                      type="text"
                      inputMode="numeric"
                      maxLength={4}
                      value={guest.building}
                      onChange={(e) =>
                        updateGuest("building", onlyDigits(e.target.value, 4))
                      }
                      placeholder="e.g., 25"
                      className={guestInputClass(guestTried && guestErrors.building)}
                    />
                  </Field>

                </div>

              </div>

            </div>

            {/* BUTTONS */}
            <div className="grid grid-cols-2 gap-3 pt-1">

              <button
                type="button"
                onClick={closeGuest}
                className="rounded-lg border-2 border-slate-300 bg-white py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleProceed}
                className="rounded-lg bg-gradient-to-r from-[#d4af37] to-[#c9a227] py-2.5 text-sm font-bold text-white shadow-[0_6px_16px_rgba(212,175,55,0.4)] transition hover:from-black hover:to-black"
              >
                {orderStatus === "error" ? "Try Again" : "Proceed with Order"}
              </button>

            </div>

          </div>
        )}
      </div>
    </div>
  );

  return (
    <section className="min-h-screen bg-gradient-to-b from-[#4a3a22] via-[#a89a88] to-[#f1eeea] px-4 pb-8 pt-28">

      <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-[2fr_1fr] lg:items-start">

        {/* LEFT FORM */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_rgba(0,0,0,0.2)]">

          {/* PROGRESS */}
          <div className="h-1.5 w-full bg-neutral-100">
            <div
              className="h-full bg-[#d4af37] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* HEADER */}
          <div className="bg-gradient-to-r from-[#2d2316] to-[#6b5844] px-6 py-5 text-center">

            <h1 className="text-xl font-light uppercase tracking-wide text-[#d4af37]">
              Akoya Premium Laundry
            </h1>

            <p className="mt-2 text-sm text-white/90">
              Step {step} of {TOTAL_STEPS}
            </p>

          </div>

          {/* SCROLLABLE CONTENT */}
          <div className="h-[550px] overflow-y-auto px-5 py-4 sm:px-6 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">

            {/* STEP 1 */}
            {step === 1 && (
              <>
                <h2 className="text-lg font-light text-neutral-700">
                  Choose Service Type:
                </h2>

                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">

                  {serviceTypes.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setService(s.id)}
                      className={`rounded-xl border p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                        service === s.id
                          ? "border-[#d4af37] bg-[#fffaf0] shadow-md"
                          : "border-neutral-200 bg-white"
                      }`}
                    >
                      <div className="text-2xl">{s.icon}</div>

                      <h3 className="mt-2 text-base font-semibold text-neutral-900">
                        {s.title}
                      </h3>

                      <p className="mt-1 text-xs text-neutral-600">
                        {s.desc}
                      </p>
                    </button>
                  ))}

                </div>
              </>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <>
                <h2 className="text-lg font-light text-neutral-600">
                  What clothes are you sending us?
                </h2>

                <div className="mt-5 grid grid-cols-1 gap-x-5 gap-y-6 md:grid-cols-2">

                  <div>
                    <h3 className="mb-3 text-base font-semibold text-neutral-900">
                      Men's
                    </h3>

                    <div className="flex flex-col gap-2">
                      {mens.map(renderItem)}
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-3 text-base font-semibold text-neutral-900">
                      Women's
                    </h3>

                    <div className="flex flex-col gap-2">
                      {womens.map(renderItem)}
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-3 text-base font-semibold text-neutral-900">
                      Household Items
                    </h3>

                    <div className="flex flex-col gap-2">
                      {household.map(renderItem)}
                    </div>
                  </div>

                </div>
              </>
            )}

            {/* STEP 3 - STEAM & OUD */}
            {step === 3 && (
              <div className="space-y-6">

                <YesNoQuestion
                  question="Do you want us to steam the garments?"
                  value={steam}
                  onChange={handleSteamChange}
                />

                <YesNoQuestion
                  question="Would you like your clothes to be incensed with Oud?"
                  value={oud}
                  onChange={handleOudChange}
                />

                {oud === "yes" && (
                  <div>

                    <h2 className="mb-5 text-lg font-semibold text-slate-700">
                      Your Oud:
                    </h2>

                    {/* Auto-selected: no click needed */}
                    <div className="w-full max-w-md rounded-xl border border-[#d4af37] bg-[#fffaf0] p-4 text-center shadow-md">
                      <img
                        src={oudProduct.image}
                        alt={oudProduct.name}
                        className="mx-auto h-56 w-56 object-cover"
                      />

                      <h3 className="mt-3 text-base font-semibold text-slate-800">
                        {oudProduct.name}
                      </h3>

                      <p className="mt-2 text-sm text-slate-500">
                        {oudProduct.description}
                      </p>

                      <p className="mt-2 text-xs font-semibold text-[#b8942b]">
                        ✓ Selected
                      </p>
                    </div>

                    <div className="mt-5 rounded-lg border border-blue-200 bg-blue-50 p-4">

                      <label className="flex cursor-pointer items-start gap-3">

                        <input
                          type="checkbox"
                          checked={oudAllergy}
                          onChange={(e) => setOudAllergy(e.target.checked)}
                          className="mt-1 h-5 w-5 accent-blue-600"
                        />

                        <div>
                          <p className="text-sm font-semibold text-blue-700">
                            I confirm that I do not have any allergy to Oud and its components.
                          </p>

                          <p className="mt-2 text-xs text-blue-600">
                            This confirmation is required for your safety.
                          </p>
                        </div>

                      </label>

                    </div>
                  </div>
                )}

              </div>
            )}

            {/* STEP 4 - PERFUME */}
            {step === 4 && (
              <div className="space-y-7">

                <YesNoQuestion
                  question="Would you like your clothes to be perfumed?"
                  value={perfumed}
                  onChange={handlePerfumeChange}
                />

                {perfumed === "yes" && (
                  <div>

                    <h2 className="mb-5 text-lg font-semibold text-slate-700">
                      Choose your preferred fragrance:
                    </h2>

                    <div className="grid grid-cols-1 gap-7 md:grid-cols-2">

                      {/* WOMEN */}
                      <div>
                        <h3 className="mb-3 border-b border-slate-200 pb-3 text-center text-base font-semibold text-[#d4af37]">
                          Women's
                        </h3>

                        <div className="space-y-4">
                          {womensPerfumes.map((perfume) => (
                            <ProductCard
                              key={perfume.id}
                              product={perfume}
                              selected={selectedPerfume === perfume.id}
                              onClick={() => setSelectedPerfume(perfume.id)}
                            />
                          ))}
                        </div>
                      </div>

                      {/* MEN */}
                      <div>
                        <h3 className="mb-3 border-b border-slate-200 pb-3 text-center text-base font-semibold text-[#d4af37]">
                          Men's
                        </h3>

                        <div className="space-y-4">
                          {mensPerfumes.map((perfume) => (
                            <ProductCard
                              key={perfume.id}
                              product={perfume}
                              selected={selectedPerfume === perfume.id}
                              onClick={() => setSelectedPerfume(perfume.id)}
                            />
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                )}

              </div>
            )}

            {/* STEP 5 - PACKAGING */}
            {step === 5 && (
              <div>

                <h2 className="mb-7 text-lg font-light text-slate-600">
                  How would you like us to package your garments?
                </h2>

                <div className="grid grid-cols-1 gap-7 md:grid-cols-3">

                  {packagingOptions.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => setPackaging(item.id)}
                      className={`cursor-pointer rounded-2xl border p-5 text-center transition-all duration-300 ${
                        packaging === item.id
                          ? "border-[#d4af37] bg-[#fffaf0] shadow-md"
                          : "border-slate-200 bg-white hover:border-[#d4af37]"
                      }`}
                    >

                      <img
                        src={
                          item.id === "fabric"
                            ? fabricColor === "Gray Light"
                              ? "/fabric-gray.png"
                              : "/fabric-cream.png"
                            : item.image
                        }
                        alt={item.name}
                        className="mx-auto h-60 w-full object-contain"
                      />

                      <h3 className="mt-4 text-base font-semibold text-black">
                        {item.name}
                      </h3>

                      {item.id === "fabric" && (
                        <div className="mt-3 flex justify-center gap-3">

                          {["Gray Light", "Cream"].map((color) => (
                            <button
                              key={color}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setPackaging("fabric");
                                setFabricColor(color);
                              }}
                              className={`rounded-full px-4 py-2 text-xs transition ${
                                fabricColor === color && packaging === "fabric"
                                  ? "bg-[#d4af37] text-white"
                                  : "bg-slate-100 text-slate-700"
                              }`}
                            >
                              {color}
                            </button>
                          ))}

                        </div>
                      )}

                      <p className="mt-3 text-sm text-slate-600">
                        {item.description}
                      </p>

                      <p
                        className={`mt-4 text-sm font-semibold ${
                          item.price === 0
                            ? "text-green-600"
                            : "text-[#d4af37]"
                        }`}
                      >
                        {item.price === 0
                          ? "Free"
                          : `+${item.price} QAR`}
                      </p>

                    </div>
                  ))}

                </div>
              </div>
            )}

            {/* STEP 6 - PERSONALIZED CARD */}
            {step === 6 && (
              <div className="space-y-4">

                <h2 className="text-lg font-light text-slate-600">
                  Want to include a personalized card?
                </h2>

                {/* FROM */}
                <div>

                  <label className="mb-2 block text-base font-semibold text-neutral-900">
                    From <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    value={fromName}
                    onChange={(e) => setFromName(e.target.value)}
                    placeholder="Your name (required)*"
                    className={`w-full rounded-lg border px-4 py-3 text-base outline-none transition ${
                      fromName.trim()
                        ? "border-slate-300 focus:border-[#d4af37]"
                        : "border-red-400 focus:border-red-500"
                    }`}
                  />

                  {!fromName.trim() && (
                    <p className="mt-2 text-sm text-red-500">
                      This field is required
                    </p>
                  )}

                </div>

                {/* TO */}
                <div>

                  <label className="mb-2 block text-base font-semibold text-neutral-900">
                    To <span className="font-normal text-neutral-500">(optional)</span>
                  </label>

                  <input
                    type="text"
                    value={toName}
                    onChange={(e) => setToName(e.target.value)}
                    placeholder="Recipient's name (optional)"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-base outline-none transition focus:border-[#d4af37]"
                  />

                </div>

              </div>
            )}

          </div>

          {/* FIXED FOOTER */}
          <div className="flex items-center justify-between border-t border-neutral-100 bg-neutral-50 px-5 py-4">

            <button
              type="button"
              onClick={handleBack}
              disabled={step === 1}
              className="rounded-lg border border-slate-300 px-7 py-3 text-sm font-semibold text-neutral-900 transition hover:bg-neutral-200 disabled:invisible"
            >
              Back
            </button>

            {/* HIDE NEXT ON STEP 6 */}
            {step !== TOTAL_STEPS && (
              <button
                type="button"
                onClick={handleNext}
                disabled={!canGoNext}
                className="rounded-lg bg-[#d4af37] px-7 py-3 text-sm font-semibold text-neutral-900 shadow-md transition hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:bg-neutral-300 disabled:text-neutral-600"
              >
                Next
              </button>
            )}

          </div>

        </div>

        {/* RIGHT - ORDER SUMMARY */}
        <aside className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_rgba(0,0,0,0.2)] lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)]">

          <div className="shrink-0 border-b border-neutral-100 px-5 py-4 text-center">

            <h2 className="text-lg font-bold text-[#d4af37]">
              📜 Order Summary
            </h2>

          </div>

          {/* Only this list scrolls. Coupon + Final Price below always stay visible */}
          <div className="max-h-[40vh] min-h-0 flex-1 overflow-y-auto px-5 py-3 text-sm text-neutral-700 lg:max-h-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">

            {selectedService ? (
              <>

                {/* SERVICE */}
                <div className="flex items-center justify-between border-b border-neutral-900 pb-2.5">

                  <span className="font-bold text-neutral-900">
                    Service Type:
                  </span>

                  <span className="flex items-center gap-2 text-sm text-neutral-900">

                    <span>{selectedService.icon}</span>
                    {selectedService.title}

                    <button
                      type="button"
                      onClick={clearService}
                      className="ml-1 text-red-500 transition hover:scale-125"
                    >
                      ✕
                    </button>

                  </span>

                </div>

                {/* GARMENTS */}
                {cartItems.length > 0 && (
                  <div className="mt-3">

                    <h3 className="mb-2 text-sm font-bold text-neutral-900">
                      Garments:
                    </h3>

                    <div className="space-y-2">

                      {cartItems.map((i) => (
                        <div
                          key={i.id}
                          className="rounded-lg bg-slate-50 px-3 py-2.5"
                        >

                          <div className="flex items-start justify-between">

                            <span className="text-sm font-semibold text-neutral-900">
                              {i.name}
                            </span>

                            <button
                              type="button"
                              onClick={() => removeAll(i.id)}
                              className="text-xs text-red-500"
                            >
                              ✕
                            </button>

                          </div>

                          <div className="mt-2 flex items-center justify-between">

                            <div className="flex items-center gap-2">

                              <button
                                type="button"
                                onClick={() => remove(i.id)}
                                className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-200 font-bold"
                              >
                                -
                              </button>

                              <span className="w-5 text-center font-semibold">
                                {cart[i.id]}
                              </span>

                              <button
                                type="button"
                                onClick={() => add(i.id)}
                                className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-200 font-bold"
                              >
                                +
                              </button>

                            </div>

                            <span className="font-semibold text-neutral-900">
                              {i.price * cart[i.id]} QAR
                            </span>

                          </div>

                        </div>
                      ))}

                    </div>

                    <div className="mt-3 border-b border-neutral-900" />

                  </div>
                )}

                {/* STEAM FINISHING */}
                {steam === "yes" && (
                  <div className="flex items-center justify-between border-b border-neutral-900 py-2.5">

                    <span className="text-neutral-900">
                      Steam Finishing:
                    </span>

                    <span className="flex items-center gap-2">

                      <span
                        className={`font-semibold ${
                          STEAM_PRICE === 0
                            ? "text-green-600"
                            : "text-neutral-900"
                        }`}
                      >
                        {STEAM_PRICE === 0
                          ? "Included"
                          : `+${STEAM_PRICE} QAR`}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleSteamChange("no")}
                        className="text-red-500 transition hover:scale-125"
                      >
                        ✕
                      </button>

                    </span>

                  </div>
                )}

                {/* INCENSE (OUD) */}
                {oud === "yes" && (
                  <div className="flex items-center justify-between border-b border-neutral-900 py-2.5">

                    <span className="text-neutral-900">
                      Incense
                    </span>

                    <span className="flex items-center gap-2">

                      <span
                        className={`font-semibold ${
                          OUD_PRICE === 0
                            ? "text-green-600"
                            : "text-neutral-900"
                        }`}
                      >
                        {OUD_PRICE === 0
                          ? "Included"
                          : `+${OUD_PRICE} QAR`}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleOudChange("no")}
                        className="text-red-500 transition hover:scale-125"
                      >
                        ✕
                      </button>

                    </span>

                  </div>
                )}

                {/* PERFUME */}
                {perfumed === "yes" && (
                  <div className="flex items-center justify-between border-b border-neutral-900 py-2.5">

                    <span className="text-neutral-900">
                      Perfume
                      {selectedPerfumeDetails && (
                        <span className="ml-1 text-xs text-neutral-500">
                          ({selectedPerfumeDetails.name})
                        </span>
                      )}
                    </span>

                    <span className="flex items-center gap-2">

                      <span
                        className={`font-semibold ${
                          PERFUME_PRICE === 0
                            ? "text-green-600"
                            : "text-neutral-900"
                        }`}
                      >
                        {PERFUME_PRICE === 0
                          ? "Included"
                          : `+${PERFUME_PRICE} QAR`}
                      </span>

                      <button
                        type="button"
                        onClick={() => handlePerfumeChange("no")}
                        className="text-red-500 transition hover:scale-125"
                      >
                        ✕
                      </button>

                    </span>

                  </div>
                )}

                {/* PACKAGING */}
                {selectedPackaging && (
                  <div className="flex items-center justify-between border-b border-neutral-900 py-2.5">

                    <span className="text-neutral-900">
                      {selectedPackaging.name}
                      {packaging === "fabric" && (
                        <span className="ml-1 text-xs text-neutral-500">
                          ({fabricColor})
                        </span>
                      )}
                    </span>

                    <span className="flex items-center gap-2">

                      <span
                        className={`font-semibold ${
                          packagingPrice === 0
                            ? "text-green-600"
                            : "text-neutral-900"
                        }`}
                      >
                        {packagingPrice === 0
                          ? "Free"
                          : `+${packagingPrice} QAR`}
                      </span>

                      <button
                        type="button"
                        onClick={() => setPackaging("")}
                        className="text-red-500 transition hover:scale-125"
                      >
                        ✕
                      </button>

                    </span>

                  </div>
                )}

                {/* PERSONALIZED CARD SUMMARY */}
                {(fromName.trim() || toName.trim()) && (
                  <div className="border-b border-neutral-100 py-3">

                    <h3 className="mb-2 text-sm font-bold text-slate-700">
                      Personalized Card:
                    </h3>

                    {fromName.trim() && (
                      <p className="text-xs text-slate-600">
                        From: {fromName}
                      </p>
                    )}

                    {toName.trim() && (
                      <p className="mt-1 text-xs text-slate-600">
                        To (optional): {toName}
                      </p>
                    )}

                  </div>
                )}

              </>
            ) : (
              <p className="py-2 text-neutral-500">
                No service selected yet
              </p>
            )}

          </div>

          {/* COUPON + FINAL PRICE + BOOK NOW */}
          <div className="shrink-0 border-t border-neutral-100 bg-neutral-50 px-5 py-5">

            <div className="flex gap-2">

              <input
                type="text"
                value={couponInput}
                onChange={(e) => {
                  setCouponInput(e.target.value);
                  setCouponError("");
                }}
                onKeyDown={(e) => e.key === "Enter" && applyCoupon()}
                placeholder="Enter coupon code"
                className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-[#d4af37]"
              />

              <button
                type="button"
                onClick={applyCoupon}
                disabled={!couponInput.trim()}
                className="whitespace-nowrap rounded-lg bg-[#d4af37] px-3 py-2 text-sm font-semibold text-white transition hover:bg-black disabled:cursor-not-allowed disabled:bg-[#d4af37]/50 disabled:hover:bg-[#d4af37]/50"
              >
                Apply Coupon
              </button>

            </div>

            {couponError && (
              <p className="mt-2 text-xs text-red-500">
                {couponError}
              </p>
            )}

            {coupon && (
              <div className="mt-3 flex items-center justify-between text-sm">

                <span className="font-semibold text-green-600">
                  {coupon} applied (-{discount} QAR)
                </span>

                <button
                  type="button"
                  onClick={removeCoupon}
                  className="text-red-500 transition hover:scale-125"
                >
                  ✕
                </button>

              </div>
            )}

            <div className="mt-4 flex items-center justify-between">

              <span className="text-lg font-bold text-slate-700">
                Final Price
              </span>

              <span className="text-lg font-bold text-[#d4af37]">
                {finalTotal} QAR
              </span>

            </div>

            {/* BOOK NOW: only appears once the whole form is filled */}
            {isOrderValid && (
              <button
                type="button"
                onClick={handleBookNow}
                className="mt-3 w-full rounded-lg bg-[#d4af37] py-3.5 text-sm font-bold text-white shadow-[0_6px_16px_rgba(212,175,55,0.4)] transition hover:bg-black"
              >
                Book Now
              </button>
            )}

            {/* Hint while the form is still incomplete */}
            {selectedService && !isOrderValid && (
              <p className="mt-3 text-center text-xs text-neutral-500">
                Still needed: {missing.join(", ")}
              </p>
            )}

          </div>

        </aside>

      </div>

      {/* GUEST POPUP: portal to <body> so the blur covers navbar + whole page */}
      {showGuest &&
        typeof document !== "undefined" &&
        createPortal(guestPopup, document.body)}

    </section>
  );
}
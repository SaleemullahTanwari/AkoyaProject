// Logo ko public folder mein "logo.png" naam se rakhein
const LOGO = "https://lundary.vercel.app/companylogo.png";

export default function FloatingLogo() {
  return (
   <a
  href="/"
  aria-label="Akoya Premium Laundry"
  className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6 flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white shadow-[0_6px_20px_rgba(0,0,0,0.25)] ring-0 transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:shadow-[0_12px_30px_rgba(0,0,0,0.35)] sm:h-20 sm:w-20"
>
  <img src={LOGO} alt="Akoya logo" className="h-full w-full object-contain p-1.5" />
</a>
  );
}
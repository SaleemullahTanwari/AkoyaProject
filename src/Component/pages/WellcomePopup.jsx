import { useEffect, useState } from "react";

// Apni image ka link ya path yahan likhein (public folder mein rakhi ho to "/welcome.png")
const WELCOME_IMAGE = "https://lundary.vercel.app/home/welcome.jpg";
const DURATION = 10; // seconds

export default function WelcomePopup() {
  const [open, setOpen] = useState(true); // true => har refresh par show hoga
  const [secondsLeft, setSecondsLeft] = useState(DURATION);
  const [started, setStarted] = useState(false); // progress bar animation shuru karne ke liye

  // Progress bar animation: thora ruk kar start taake 0% se 100% tak smooth chale
  useEffect(() => {
    if (!open) return;

    const t = setTimeout(() => setStarted(true), 50);
    return () => clearTimeout(t);
  }, [open]);

  // Countdown: har second 1 kam hoga, 0 par popup band
  useEffect(() => {
    if (!open) return;

    const timer = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(timer);
          setOpen(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [open]);

  // Esc key se band karna + popup khula ho to background scroll band
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md overflow-hidden rounded-3xl border-2 border-[#d4af37] bg-gradient-to-b from-[#fff7e0] to-white px-8 pb-8 pt-10 text-center shadow-[0_25px_60px_rgba(0,0,0,0.35)]"
      >
        {/* Decorative dots */}
        <span className="absolute left-4 top-4 h-4 w-4 rounded-full bg-[#d4af37]/30" />
        <span className="absolute right-3 top-[35%] h-2.5 w-2.5 rounded-full bg-[#d4af37]/30" />
        <span className="absolute left-2 top-[50%] h-2.5 w-2.5 rounded-full bg-[#d4af37]/30" />
        <span className="absolute bottom-4 right-4 h-5 w-5 rounded-full bg-[#d4af37]/30" />

        {/* Close button */}
        <button
          onClick={() => setOpen(false)}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-xl text-slate-700 shadow transition hover:bg-slate-200"
        >
          ✕
        </button>

        {/* Image */}
        <img
          src={WELCOME_IMAGE}
          alt="Welcome"
          className="mx-auto h-70 w-auto object-contain"
        />

        {/* Text */}
        <h2 className="mt-6 text-3xl font-extrabold text-[#d4af37]">Welcome dear guests</h2>
        <p className="mt-4 text-base leading-7 text-slate-600">
          We're delighted to have you visit AKOYA Premium Laundry. Experience our exceptional
          laundry and garment care services
        </p>

        {/* Progress bar (left se right bharti hai) */}
        <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-[#d4af37] transition-[width] ease-linear"
            style={{
              width: started ? "100%" : "0%",
              transitionDuration: `${DURATION}s`,
            }}
          />
        </div>

        <p className="mt-3 text-sm text-slate-500">
          This message will close automatically in {secondsLeft} seconds
        </p>
      </div>
    </div>
  );
}
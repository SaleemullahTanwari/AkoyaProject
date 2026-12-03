import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Image link, or a path if the file is in the public folder (for example "/welcome.png")
const WELCOME_IMAGE = "https://lundary.vercel.app/home/welcome.jpg";
const DURATION = 10; // seconds before it closes by itself
const EXIT_MS = 250; // length of the closing animation

// false = show on every page load/refresh (like before)
// true  = show once per browser session (a refresh does not show it again)
const SHOW_ONCE_PER_SESSION = false;
const STORAGE_KEY = "akoya-welcome-seen";

// Remembers that the popup was closed during this page load,
// so it does not come back when the layout re-mounts (for example after a 404 page).
let dismissedThisLoad = false;

const seenInThisSession = () => {
  if (!SHOW_ONCE_PER_SESSION) return false;

  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
};

export default function WelcomePopup() {
  const [open, setOpen] = useState(() => !dismissedThisLoad && !seenInThisSession());
  const [visible, setVisible] = useState(false); // drives the fade/zoom animation
  const [barFull, setBarFull] = useState(false); // starts the progress bar
  const [secondsLeft, setSecondsLeft] = useState(DURATION);

  const closingRef = useRef(false);
  const closeButtonRef = useRef(null);

  // Close with a short exit animation. Safe to call more than once.
  const close = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    dismissedThisLoad = true;

    if (SHOW_ONCE_PER_SESSION) {
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Storage can be blocked (private mode). The popup may show again next time.
      }
    }

    setVisible(false);
    setTimeout(() => setOpen(false), EXIT_MS);
  }, []);

  // Start the entrance animation and the progress bar just after the first paint
  useEffect(() => {
    if (!open) return;

    const t = setTimeout(() => {
      setVisible(true);
      setBarFull(true);
    }, 30);

    return () => clearTimeout(t);
  }, [open]);

  // Countdown: one second at a time
  useEffect(() => {
    if (!open) return;

    const timer = setInterval(() => {
      setSecondsLeft((s) => Math.max(s - 1, 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [open]);

  // Close automatically when the countdown reaches 0
  useEffect(() => {
    if (open && secondsLeft === 0) close();
  }, [open, secondsLeft, close]);

  // Escape closes it, the page behind stays still, and focus goes to the close button
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === "Escape") close();
    };

    const root = document.documentElement;
    const previousOverflow = document.body.style.overflow;
    const previousGutter = root.style.scrollbarGutter;

    // Keep the scrollbar's space reserved while scrolling is locked.
    // Without this the page jumps sideways when the scrollbar disappears and comes back.
    root.style.scrollbarGutter = "stable";
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", onKey);
    closeButtonRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      root.style.scrollbarGutter = previousGutter;
    };
  }, [open, close]);

  if (!open || typeof document === "undefined") return null;

  const popup = (
    <div
      // Only a click on the dark area closes it, not a click that starts inside the card
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      // touchAction none: finger swipes cannot scroll the page behind the popup
      style={{ zIndex: 2147483647, touchAction: "none" }}
      className={`fixed inset-0 flex items-center justify-center overflow-hidden overscroll-none bg-black/55 p-4 backdrop-blur-md transition-opacity duration-300 motion-reduce:transition-none ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-title"
        aria-describedby="welcome-text"
        className={`relative w-full max-w-md rounded-3xl border-2 border-[#d4af37] bg-gradient-to-b from-[#fff7e0] to-white px-6 pb-6 pt-12 text-center shadow-[0_25px_60px_rgba(0,0,0,0.4)] transition-all duration-300 motion-reduce:transition-none sm:px-8 sm:pb-8 ${
          visible ? "translate-y-0 scale-100 opacity-100" : "translate-y-3 scale-95 opacity-0"
        }`}
      >
        {/* Decorative dots */}
        <span className="pointer-events-none absolute left-4 top-4 h-4 w-4 rounded-full bg-[#d4af37]/30" />
        <span className="pointer-events-none absolute right-3 top-[35%] h-2.5 w-2.5 rounded-full bg-[#d4af37]/30" />
        <span className="pointer-events-none absolute left-2 top-[50%] h-2.5 w-2.5 rounded-full bg-[#d4af37]/30" />
        <span className="pointer-events-none absolute bottom-4 right-4 h-5 w-5 rounded-full bg-[#d4af37]/30" />

        {/* Close button */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-xl text-slate-700 shadow transition hover:bg-slate-200 active:scale-95"
        >
          ✕
        </button>

        {/* Image: its height follows the screen height so the card never needs to scroll */}
        <img
          src={WELCOME_IMAGE}
          alt=""
          className="mx-auto h-[min(15rem,26svh)] w-auto object-contain [@media(max-height:600px)]:hidden"
        />

        {/* Text */}
        <h2
          id="welcome-title"
          className="mt-5 text-2xl font-extrabold text-[#b8942b] sm:text-3xl [@media(max-height:600px)]:mt-0"
        >
          Welcome dear guests
        </h2>

        <p
          id="welcome-text"
          className="mt-3 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7 [@media(max-height:600px)]:hidden"
        >
          We're delighted to have you visit AKOYA Premium Laundry. Experience our
          exceptional laundry and garment care services.
        </p>

        <button
          type="button"
          onClick={close}
          className="mt-5 w-full rounded-full bg-[#d4af37] py-3 text-sm font-bold text-neutral-900 shadow-[0_6px_16px_rgba(212,175,55,0.4)] transition hover:bg-black hover:text-white active:scale-[0.98]"
        >
          Continue to website
        </button>

        {/* Progress bar (fills from left to right) */}
        <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-[#d4af37] transition-[width] ease-linear"
            style={{
              width: barFull ? "100%" : "0%",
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

  // Rendered straight in <body> so it sits above the navbar and blurs the whole page
  return createPortal(popup, document.body);
}
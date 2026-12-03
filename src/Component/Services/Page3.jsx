
import { Link } from "react-router-dom";

export default function Page3() {
  return (
    <section
      id="contact"
      className="flex min-h-[417px] w-full items-center justify-center bg-[#1c1c1c] px-4 py-20 border-3 border-warning"
    >
      <div className="mx-auto flex max-w-[1000px] flex-col items-center text-center">
        <h2 className="text-3xl font-light tracking-wide text-[#d4af37] sm:text-[38px]">
          Need Personalized Service?
        </h2>

        <p className="mt-8 max-w-[990px] text-base leading-8 text-neutral-200 sm:text-lg">
          Our VIP concierge team is available 24/7 to handle special requests,
          delicate items, or bulk orders for businesses and residences.
        </p>

        <Link
          to="/contact"
          className="mt-9 inline-flex h-12 items-center gap-3 rounded-full bg-[#d4af37] px-6 text-base sm:h-[58px] sm:px-10 sm:text-lg font-semibold text-neutral-900 transition-colors duration-300 hover:bg-white hover:text-black"
        >
          Contact Concierge
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.5 8.6 8.6 0 0 1-3.8-.9L3 21l1.9-5.4A8.4 8.4 0 0 1 4 11.5 8.5 8.5 0 0 1 12.5 3 8.4 8.4 0 0 1 21 11.5z" />
            <circle cx="8.5" cy="11.5" r="0.6" fill="currentColor" />
            <circle cx="12.5" cy="11.5" r="0.6" fill="currentColor" />
            <circle cx="16.5" cy="11.5" r="0.6" fill="currentColor" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
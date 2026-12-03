export default function ScheduleBanner() {
  return (
    <section className="flex min-h-[520px] w-full items-center justify-center bg-gradient-to-r from-[#4d4d4d] to-[#e9e9e9] px-4 py-24 lg:min-h-[600px]">
      <div className="flex flex-col items-center text-center">
        <h2 className="text-4xl font-light text-white sm:text-6xl lg:text-[62px] lg:leading-none">
          Luxury Laundry. Reimagined.
        </h2>

        <div className="mt-6 flex items-center gap-6">
          <span className="hidden h-px w-20 bg-[#d4af37] sm:block" />
          <p className="text-lg tracking-[0.2em] text-[#d4af37] sm:text-1xl">
            AKOYA COLLECTION
          </p>
          <span className="hidden h-px w-24 bg-[#d4af37] sm:block" />
        </div>

        <a
          href="#booking"
          className="mt-12 rounded-full bg-[#d4af37] px-4 py-2.5 text-base font-medium sm:py-3 sm:text-xl text-neutral-900 transition-colors duration-300 hover:bg-black hover:text-white sm:text-1xl"
        >
          Schedule Your Pickup
        </a>
      </div>
    </section>
  );
}






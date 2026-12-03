
const values = [
  {
    title: "Excellence",
    desc: "Every item, every wash, every fragrance meets the highest standards.",
  },
  {
    title: "Innovation",
    desc: "We use advanced systems and smart logistics to deliver faster and cleaner results.",
  },
  {
    title: "Sustainability",
    desc: "We commit to eco-friendly methods and responsible operations.",
  },
  {
    title: "Customer Focus",
    desc: "Your satisfaction drives everything we do.",
  },
];

export default function VisionMission() {
  return (
    <section id="vision" className="bg-[#f4f6f9] px-4 pb-20 pt-28 sm:px-8 xl:px-12">
      <div className="mx-auto w-full max-w-[1920px]">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-4xl font-extrabold leading-tight text-[#111827] sm:text-[44px]">
            Vision &amp; Mission
          </h2>
          <p className="mt-2 text-lg font-semibold text-[#d4af37]">Akoya Premium Laundry</p>
          <p className="mt-2 text-sm italic text-slate-500">
            Redefining Fabric Care and Personal Luxury in Qatar
          </p>
          <div className="mx-auto mt-5 h-[3px] w-20 bg-[#d4af37]" />
        </div>

        {/* items-start zaroori hai, warna sticky kaam nahi karta */}
        <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_2fr]">
          {/* LEFT COLUMN (sticky) */}
          <div className="flex flex-col gap-6 lg:sticky lg:top-24">
            {/* Image card */}
            <div className="relative h-[420px] overflow-hidden rounded-xl lg:h-[700px] shadow-[0_6px_20px_rgba(0,0,0,0.1)]">
              <img
                src="https://lundary.vercel.app/terms/ourmission.jpeg"
                alt="Akoya fragrance and towels"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 p-5">
                <h3 className="text-xl font-bold text-white">Excellence in Every Detail</h3>
                <p className="mt-1.5 text-xs font-medium text-white/90">
                  Technology, Artistry, and Care
                </p>
              </div>
            </div>

            {/* CTA card */}
            <div className="rounded-xl bg-gradient-to-br from-[#d4af37] to-[#c19b27] p-5 shadow-[0_6px_20px_rgba(0,0,0,0.1)]">
              <p className="text-sm font-bold text-white">Experience Excellence Today</p>
              <a
                href="/book"
                className="mt-4 block rounded-lg bg-white py-3 text-center text-sm font-bold text-[#c19b27] transition-colors duration-300 hover:bg-[#111827] hover:text-white"
              >
                Book Now
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN (scrolls) */}
          <div className="flex flex-col gap-10">
            {/* Vision */}
            <div className="grid min-h-[280px] grid-cols-1 overflow-hidden rounded-xl bg-white shadow-[0_6px_20px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.18)] sm:grid-cols-[40%_1fr]">
              <div className="flex items-center justify-center bg-gradient-to-br from-[#d4af37] to-[#c19b27] px-6 py-8">
                <h3 className="text-center text-3xl font-extrabold leading-[1.1] text-white sm:text-[34px]">
                  Our
                  <br />
                  Vision
                </h3>
              </div>
              <div className="flex items-center px-5 py-8 sm:px-8 sm:py-10">
                <p className="text-[15px] leading-[1.8] text-slate-700">
                  To redefine fabric care and personal luxury in Qatar through innovation,
                  fragrance, and flawless service — making Akoya Premium Laundry the symbol of
                  elegance and trust in every home.
                </p>
              </div>
            </div>

            {/* Mission */}
            <div className="grid min-h-[300px] grid-cols-1 overflow-hidden rounded-xl bg-white shadow-[0_6px_20px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.18)] sm:grid-cols-[1fr_40%]">
              <div className="order-2 flex items-center px-5 py-8 sm:order-1 sm:px-8 sm:py-10">
                <p className="text-[15px] leading-[1.8] text-slate-700">
                  At Akoya Premium Laundry, we strive to offer premium laundry, delivery, and
                  custom perfume solutions that combine technology, artistry, and care. Our
                  mission is to transform daily routines into refined experiences through
                  exceptional service, attention to detail, and sustainable practices.
                </p>
              </div>
              <div className="order-1 flex items-center justify-center bg-[#151c2c] px-6 py-8 sm:order-2">
                <h3 className="text-center text-3xl font-extrabold leading-[1.1] text-white sm:text-[34px]">
                  Our
                  <br />
                  Mission
                </h3>
              </div>
            </div>

            {/* Core values */}
            <div className="rounded-xl bg-white px-7 py-10 shadow-[0_6px_20px_rgba(0,0,0,0.08)] transition-all duration-300 hover:shadow-[0_16px_40px_rgba(0,0,0,0.18)]">
              <h3 className="text-center text-2xl font-bold text-[#111827]">Our Core Values</h3>

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {values.map((v) => (
                  <div
                    key={v.title}
                    className="flex gap-3.5 rounded-xl border-l-[6px] border-[#d4af37] bg-gradient-to-r from-slate-50 to-white px-5 py-7 shadow-[0_4px_14px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,0.16)]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#d4af37]">
                      <span className="h-3 w-3 rounded-full bg-white" />
                    </span>
                    <div>
                      <h4 className="text-[15px] font-bold text-[#111827]">{v.title}</h4>
                      <p className="mt-1.5 text-[13px] leading-[1.7] text-slate-500">{v.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
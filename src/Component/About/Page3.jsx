import {
  FaTshirt,
  FaBoxOpen,
  FaPumpSoap,
  FaSprayCan,
  FaBox,
  FaGift,
  FaWhatsapp,
  FaRobot,
} from "react-icons/fa";

const steps = [
  { icon: FaTshirt, title: "Select Wash Type", desc: "Standard or Express wash options to suit your needs" },
  { icon: FaBoxOpen, title: "Choose Garments", desc: "From daily wear to delicate couture - we handle all" },
  { icon: FaPumpSoap, title: "Steam Finishing", desc: "Professional pressing for impeccable results" },
  { icon: FaSprayCan, title: "Fragrance Infusion", desc: "Luxury scents for men and women" },
  { icon: FaBox, title: "Packaging", desc: "Choose from our premium wrapping options" },
  { icon: FaGift, title: "Personalization", desc: "Add a custom card for gifts" },
  { icon: FaWhatsapp, title: "WhatsApp Checkout", desc: "Easy confirmation via WhatsApp" },
  { icon: FaRobot, title: "AI Assistance", desc: "3D avatars guide you in Arabic & English" },
];

export default function ServiceJourney() {
  return (
    <section className="bg-[#f8f5f1] px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-4xl font-light text-neutral-900 sm:text-5xl">
          Our Service Journey
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className="rounded-xl bg-white px-6 pb-8 pt-8 text-center shadow-[0_2px_10px_rgba(0,0,0,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_22px_rgba(0,0,0,0.12)]"
            >
              <Icon className="text-[40px] text-[#d4af37]" />
              <h3 className="mt-5 text-xl font-semibold text-neutral-900">
                {i + 1}. {title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-neutral-700">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
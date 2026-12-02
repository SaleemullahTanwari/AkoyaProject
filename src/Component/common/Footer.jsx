
import {
  MapPin,
  Phone,
  Mail,
  ChevronRight,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";

const Footer = () => {
  const services = [
    "Premium Laundry",
    "Dry Cleaning",
    "Steam Pressing",
    "Fragrance Infusion",
    "Couture Care",
    "VIP Club",
  ];

  return (
    <footer className="w-full bg-[#1D1D1D] text-white">

      {/* Main Footer */}
      <div className="mx-auto grid max-w-[1800px] grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.1fr_1.1fr_1.1fr] lg:gap-8 lg:px-9 lg:py-16">

        {/* Brand */}
        <div>
          <a href="/">
            <img
              src="https://lundary.vercel.app/companylogo.png"
              alt="Akoya Luxury Laundry"
              className="mb-7 h-13 w-auto object-contain"
            />
          </a>

          <p className="mb-7 max-w-[350px] text-[15px] leading-7 text-[#B8B8B8]">
            Luxury garment care redefined.
            Serving Doha's discerning clients with
            unparalleled quality and service.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-5">

            <a
              href="#"
              aria-label="X"
              className="text-[#B8B8B8] transition hover:text-[#D9B332]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-6 w-6"
              >
                <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.6 22H2.4l7.3-8.4L1.8 2h6.5l4.5 6.7L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
              </svg>
            </a>

            <a
              href="#"
              aria-label="Instagram"
              className="text-[#B8B8B8] transition hover:text-[#D9B332]"
            >
              <FaInstagram size={25} />
            </a>

            <a
              href="#"
              aria-label="Facebook"
              className="text-[#B8B8B8] transition hover:text-[#D9B332]"
            >
              <FaFacebookF size={25} />
            </a>

          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="mb-8 text-xl font-semibold tracking-wide text-[#D9B332]">
            OUR SERVICES
          </h3>

          <ul className="space-y-4">
            {services.map((service) => (
              <li key={service}>
                <a
                  href="#"
                  className="group flex items-center gap-2 text-[15px] text-[#B8B8B8] transition hover:translate-x-1 hover:text-[#D9B332]"
                >
                  <ChevronRight
                    size={16}
                    className="shrink-0 text-[#D9B332]"
                  />
                  {service}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-8 text-xl font-semibold tracking-wide text-[#D9B332]">
            CONTACT US
          </h3>

          <div className="space-y-5">

            <div className="flex items-center gap-4">
              <MapPin
                size={22}
                className="shrink-0 text-[#D9B332]"
              />
              <p className="text-[15px] text-[#B8B8B8]">
                West Bay, Doha, Qatar
              </p>
            </div>

            <div className="flex items-center gap-4">
              <Phone
                size={22}
                className="shrink-0 text-[#D9B332]"
              />
              <a
                href="tel:+97433689993"
                className="text-[15px] text-[#B8B8B8] transition hover:text-[#D9B332]"
              >
                +974 3368 9993
              </a>
            </div>

            <div className="flex items-center gap-4">
              <Mail
                size={22}
                className="shrink-0 text-[#D9B332]"
              />
              <a
                href="mailto:Akoyaluxurylaundry@gmail.com"
                className="break-all text-[15px] text-[#B8B8B8] transition hover:text-[#D9B332]"
              >
                Akoyaluxurylaundry@gmail.com
              </a>
            </div>

          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="mb-8 text-xl font-semibold tracking-wide text-[#D9B332]">
            NEWSLETTER
          </h3>

          <p className="mb-6 max-w-[350px] text-[15px] leading-7 text-[#B8B8B8]">
            Subscribe for exclusive offers and
            garment care tips.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for subscribing!");
              e.target.reset();
            }}
            className="flex flex-col gap-5"
          >
            <input
              type="email"
              placeholder="Your email address"
              required
              className="h-[52px] w-full rounded-md border border-[#5C512F] bg-[#292929] px-5 text-[15px] text-white outline-none transition placeholder:text-gray-400 focus:border-[#D9B332]"
            />

            <button
              type="submit"
              className="h-[50px] w-full rounded-md bg-[#D9B332] text-[16px] font-semibold text-black transition hover:bg-white"
            >
              Subscribe
            </button>
          </form>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-[#494949]">
        <div className="mx-auto flex max-w-[1800px] flex-col items-center justify-between gap-4 px-6 py-5 md:flex-row md:px-9">

          <p className="text-sm text-[#888888]">
            © {new Date().getFullYear()} Akoya Luxury Laundry. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-[#888888]">

            <a href="#" className="transition hover:text-[#D9B332]">
              Privacy Policy
            </a>

            <a href="#" className="transition hover:text-[#D9B332]">
              Terms of Service
            </a>

            <a href="#" className="transition hover:text-[#D9B332]">
              Sitemap
            </a>

          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;

import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi'
import { FaInstagram, FaTwitter, FaWhatsapp } from 'react-icons/fa'

const EMAILJS_SERVICE_ID = 'service_w7vvmpf'
const EMAILJS_TEMPLATE_ID = 'template_9modqc5'
const EMAILJS_PUBLIC_KEY = 'bvH3EBBLwg8VsV-3i'

const contactInfo = [
  { icon: FiMapPin, title: 'Location', text: 'West Bay, Doha, Qatar' },
  { icon: FiPhone, title: 'Phone', text: '+974 1234 5678' },
  { icon: FiMail, title: 'Email', text: 'info@akoyalaundry.com' },
]

const socials = [
  { icon: FaInstagram, label: 'Instagram', href: '#' },
  { icon: FaTwitter, label: 'Twitter', href: '#' },
  { icon: FaWhatsapp, label: 'WhatsApp', href: '#' },
]

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (sending) return

    setSending(true)
    setError('')
    setSent(false)

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          message: form.message.trim(),
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      )

      setSent(true)
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setSent(false), 5000)
    } catch (err) {
      console.error('EmailJS error:', err)
      setError('Sorry, your message could not be sent. Please try again.')
    } finally {
      setSending(false)
    }
  }

  const input =
    'w-full rounded-lg border border-neutral-200 bg-[#fafafa] px-4 py-3.5 text-[15px] text-neutral-900 placeholder:text-neutral-500 outline-none transition focus:border-[#d4af37] focus:bg-white focus:ring-2 focus:ring-[#d4af37]/20'

  return (
    <section className="bg-[#f8f5f1] px-4 pb-24 pt-16 sm:px-8 lg:px-[85px]">
      <div className="mx-auto max-w-[1260px]">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-4xl font-light text-neutral-900 sm:text-5xl">Contact Us</h2>
          <div className="mt-4 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-[#d4af37]" />
            <p className="text-base font-semibold uppercase tracking-[0.15em] text-[#d4af37]">
              Get in touch
            </p>
            <span className="h-px w-12 bg-[#d4af37]" />
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_552px] lg:gap-16">
          {/* LEFT */}
          <div>
            <h3 className="text-xl font-semibold text-neutral-900">How to reach us</h3>
            <p className="mt-6 max-w-[600px] text-base leading-8 text-neutral-800">
              Our concierge team is available to assist you with any inquiries about our luxury
              laundry services. Reach out via your preferred method and we'll respond promptly.
            </p>

            <ul className="mt-10 space-y-7">
              {contactInfo.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#f3ead2] text-xl text-[#d4af37]">
                    <Icon />
                  </span>
                  <div>
                    <p className="text-lg font-semibold text-neutral-900">{title}</p>
                    <p className="mt-0.5 text-base text-neutral-800">{text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <h3 className="mt-12 text-xl font-semibold text-neutral-900">Follow Us</h3>
            <div className="mt-5 flex gap-4">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1c1c1c] text-lg text-white transition-colors duration-300 hover:bg-[#d4af37] hover:text-black"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT: Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-xl bg-white p-5 shadow-[0_8px_30px_rgba(0,0,0,0.08)] sm:p-10"
          >
            <h3 className="text-xl font-semibold text-neutral-900">Send us a message</h3>

            <div className="mt-6">
              <label htmlFor="name" className="text-sm font-semibold text-neutral-900">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className={`${input} mt-2`}
              />
            </div>

            <div className="mt-6">
              <label htmlFor="email" className="text-sm font-semibold text-neutral-900">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className={`${input} mt-2`}
              />
            </div>

            <div className="mt-6">
              <label htmlFor="message" className="text-sm font-semibold text-neutral-900">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="How can we help you?"
                className={`${input} mt-2 resize-y`}
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="mt-8 h-12 w-full rounded-lg bg-[#1c1c1c] text-base font-semibold text-white transition-colors duration-300 hover:bg-[#d4af37] hover:text-black disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-[#1c1c1c] disabled:hover:text-white"
            >
              {sending ? 'Sending...' : 'Send Message'}
            </button>

            {sent && (
              <p className="mt-4 text-center text-sm font-medium text-green-700">
                Thank you! Your message has been sent.
              </p>
            )}

            {error && (
              <p className="mt-4 text-center text-sm font-medium text-red-600">
                {error}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
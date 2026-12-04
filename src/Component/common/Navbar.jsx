

// import { useEffect, useState } from 'react'
// import { Link, NavLink, useLocation } from 'react-router-dom'
// import { FiMenu, FiX } from 'react-icons/fi'

// const SCROLL_AFTER = 50

// // Route of your booking page (same as in App.jsx <Route path="...">)
// const BOOKING_ROUTE = '/book-now'

// // Has no page on purpose: the catch-all route in App.jsx shows the 404 page
// const LOGIN_ROUTE = '/login'

// // Pages that start with a dark photo, so the navbar can start transparent there.
// // Every other page (login/404, about, vision, ...) gets the dark navbar from the start.
// const HERO_PAGES = ['/', '/services', '/contact', BOOKING_ROUTE]

// // Navbar background when it is dark. Make it lighter or darker by changing the last number (0 to 1).
// const DARK_BG = 'rgba(25, 25, 25, 0.92)'

// const links = [
//   { label: 'Home', to: '/' },
//   { label: 'Services', to: '/services' },
//   { label: 'About', to: '/about' },
//   { label: 'Vision & Mission', to: '/vision-mission' },
//   { label: 'Contact', to: '/contact' },
// ]

// const Navbar = () => {
//   const [open, setOpen] = useState(false)
//   const [scrolled, setScrolled] = useState(false)

//   const { pathname } = useLocation()

//   const hasHero = HERO_PAGES.includes(pathname)

//   // Dark when: scrolled, mobile menu open, or the page has no dark photo at the top
//   const isDark = scrolled || open || !hasHero

//   // Scroll detection
//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > SCROLL_AFTER)
//     }

//     handleScroll()

//     window.addEventListener('scroll', handleScroll, {
//       passive: true,
//     })

//     return () => {
//       window.removeEventListener('scroll', handleScroll)
//     }
//   }, [])

//   // Page change
//   useEffect(() => {
//     setOpen(false)
//     window.scrollTo(0, 0)
//     setScrolled(false)
//   }, [pathname])

//   // Navbar styles
//   const navbarStyle = {
//     backgroundColor: isDark ? DARK_BG : 'transparent',

//     backdropFilter: isDark ? 'blur(14px)' : 'none',

//     WebkitBackdropFilter: isDark ? 'blur(14px)' : 'none',

//     boxShadow: isDark ? '0 2px 20px rgba(0, 0, 0, 0.25)' : 'none',

//     transition: 'all 300ms ease',
//   }

//   // Navigation link styling
//   const linkClass = ({ isActive }) =>
//     `font-semibold uppercase transition-colors duration-300 hover:text-[#D4B13C] ${
//       isActive ? 'text-[#D4B13C]' : 'text-white'
//     }`

//   // Button styling (dark background so it is visible on any page)
//   const btn =
//     'rounded-full border border-[#D4B13C] bg-black/40 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#D4B13C]/30 lg:px-5 lg:text-base'

//   // Book Now button styling
//   const bookBtn =
//     'rounded-full border border-[#D4B13C] bg-[#D4B13C] px-5 py-2.5 font-semibold text-black transition-all duration-300 hover:bg-white'

//   return (
//     <header
//       className="fixed left-0 top-0 z-[9999] w-full"
//       style={navbarStyle}
//     >
//       <nav className="flex h-[70px] items-center justify-between px-5">

//         {/* Logo */}
//         <Link to="/" className="flex items-center">
//           <img
//             src="https://lundary.vercel.app/companylogo.png"
//             alt="Akoya Luxury Laundry"
//             className="h-12 w-auto"
//           />
//         </Link>

//         {/* Desktop Navigation */}
//         <ul className="hidden items-center gap-8 lg:flex">
//           {links.map((item) => (
//             <li key={item.to}>
//               <NavLink
//                 to={item.to}
//                 end={item.to === '/'}
//                 className={linkClass}
//               >
//                 {item.label}
//               </NavLink>
//             </li>
//           ))}
//         </ul>

//         {/* Desktop Buttons */}
//         <div className="hidden items-center gap-3 lg:flex">

//           <button className={btn}>
//             العربية
//           </button>

//           <Link to={LOGIN_ROUTE} className={btn}>
//             Client Login
//           </Link>

//           <Link to={BOOKING_ROUTE} className={bookBtn}>
//             Book Now
//           </Link>

//         </div>

//         {/* Mobile: Book Now (always visible) + Menu button */}
//         <div className="flex items-center gap-3 lg:hidden">

//           <Link
//             to={BOOKING_ROUTE}
//             className="rounded-full border border-[#D4B13C] bg-[#D4B13C] px-4 py-2 text-sm font-semibold text-black"
//           >
//             Book Now
//           </Link>

//           <button
//             onClick={() => setOpen(!open)}
//             aria-label="Toggle menu"
//             aria-expanded={open}
//             className="text-2xl text-white"
//           >
//             {open ? <FiX /> : <FiMenu />}
//           </button>

//         </div>

//       </nav>

//       {/* Mobile Navigation */}
//       {open && (
//         <div className="flex flex-col gap-4 border-t border-white/20 px-5 pb-6 pt-4 lg:hidden">

//           {links.map((item) => (
//             <NavLink
//               key={item.to}
//               to={item.to}
//               end={item.to === '/'}
//               onClick={() => setOpen(false)}
//               className={linkClass}
//             >
//               {item.label}
//             </NavLink>
//           ))}

//           <button className={btn}>
//             العربية
//           </button>

//           <Link
//             to={LOGIN_ROUTE}
//             onClick={() => setOpen(false)}
//             className={`${btn} text-center`}
//           >
//             Client Login
//           </Link>

//           <Link
//             to={BOOKING_ROUTE}
//             onClick={() => setOpen(false)}
//             className="rounded-full bg-[#D4B13C] px-4 py-2 text-center text-sm font-semibold text-black"
//           >
//             Book Now
//           </Link>

//         </div>
//       )}

//     </header>
//   )
// }

// export default Navbar 


import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FiMenu, FiX } from 'react-icons/fi'
import { useLanguage } from './LanguageContext'

const SCROLL_AFTER = 50

// Mobile menu khula ho aur itne pixel scroll ho to menu khud band ho jaye
const CLOSE_MENU_AFTER_SCROLL = 30

// Route of your booking page (same as in App.jsx <Route path="...">)
const BOOKING_ROUTE = '/book-now'

// Has no page on purpose: the catch-all route in App.jsx shows the 404 page
const LOGIN_ROUTE = '/login'

// Pages that start with a dark photo, so the navbar can start transparent there.
// Every other page (login/404, about, vision, ...) gets the dark navbar from the start.
const HERO_PAGES = ['/', '/services', '/contact', BOOKING_ROUTE]

// Navbar background when it is dark. Make it lighter or darker by changing the last number (0 to 1).
const DARK_BG = 'rgba(25, 25, 25, 0.92)'

// label ki jagah ab translation key hai
const links = [
  { key: 'home', to: '/' },
  { key: 'services', to: '/services' },
  { key: 'about', to: '/about' },
  { key: 'vision', to: '/vision-mission' },
  { key: 'contact', to: '/contact' },
]

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const { pathname } = useLocation()
  const { t, toggleLang } = useLanguage()

  const hasHero = HERO_PAGES.includes(pathname)

  // Dark when: scrolled, mobile menu open, or the page has no dark photo at the top
  const isDark = scrolled || open || !hasHero

  // Scroll detection (navbar background)
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > SCROLL_AFTER)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // Mobile menu khula ho to page scroll karne par khud band ho jaye
  useEffect(() => {
    if (!open) return

    const startY = window.scrollY

    const closeOnScroll = () => {
      if (Math.abs(window.scrollY - startY) > CLOSE_MENU_AFTER_SCROLL) {
        setOpen(false)
      }
    }

    window.addEventListener('scroll', closeOnScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', closeOnScroll)
    }
  }, [open])

  // Page change
  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
    setScrolled(false)
  }, [pathname])

  // Navbar styles
  const navbarStyle = {
    backgroundColor: isDark ? DARK_BG : 'transparent',

    backdropFilter: isDark ? 'blur(14px)' : 'none',

    WebkitBackdropFilter: isDark ? 'blur(14px)' : 'none',

    boxShadow: isDark ? '0 2px 20px rgba(0, 0, 0, 0.25)' : 'none',

    transition: 'all 300ms ease',
  }

  // Navigation link styling
  const linkClass = ({ isActive }) =>
    `font-semibold uppercase transition-colors duration-300 hover:text-[#D4B13C] ${
      isActive ? 'text-[#D4B13C]' : 'text-white'
    }`

  // Button styling (dark background so it is visible on any page)
  const btn =
    'rounded-full border border-[#D4B13C] bg-black/40 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#D4B13C]/30 lg:px-5 lg:text-base'

  // Book Now button styling
  const bookBtn =
    'rounded-full border border-[#D4B13C] bg-[#D4B13C] px-5 py-2.5 font-semibold text-black transition-all duration-300 hover:bg-white'

  return (
  <header
  translate="no"
  className="fixed left-0 top-0 z-[9999] w-full"
  style={navbarStyle}
>
      <nav className="flex h-[70px] items-center justify-between px-5">

        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src="https://lundary.vercel.app/companylogo.png"
            alt={t('logoAlt')}
            className="h-12 w-auto"
          />
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={linkClass}
              >
                {t(item.key)}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-3 lg:flex">

          <button onClick={toggleLang} className={btn}>
            {t('switchLang')}
          </button>

          <Link to={LOGIN_ROUTE} className={btn}>
            {t('login')}
          </Link>

          <Link to={BOOKING_ROUTE} className={bookBtn}>
            {t('book')}
          </Link>

        </div>

        {/* Mobile: Book Now (always visible) + Menu button */}
        <div className="flex items-center gap-3 lg:hidden">

          <Link
            to={BOOKING_ROUTE}
            className="rounded-full border border-[#D4B13C] bg-[#D4B13C] px-4 py-2 text-sm font-semibold text-black"
          >
            {t('book')}
          </Link>

          <button
            onClick={() => setOpen(!open)}
            aria-label={t('toggleMenu')}
            aria-expanded={open}
            className="text-2xl text-white"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>

        </div>

      </nav>

      {/* Mobile Navigation */}
      {open && (
        <div className="flex flex-col gap-4 border-t border-white/20 px-5 pb-6 pt-4 lg:hidden">

          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setOpen(false)}
              className={linkClass}
            >
              {t(item.key)}
            </NavLink>
          ))}

          <button
            onClick={() => {
              toggleLang()
              setOpen(false)
            }}
            className={btn}
          >
            {t('switchLang')}
          </button>

          <Link
            to={LOGIN_ROUTE}
            onClick={() => setOpen(false)}
            className={`${btn} text-center`}
          >
            {t('login')}
          </Link>

          <Link
            to={BOOKING_ROUTE}
            onClick={() => setOpen(false)}
            className="rounded-full bg-[#D4B13C] px-4 py-2 text-center text-sm font-semibold text-black"
          >
            {t('book')}
          </Link>

        </div>
      )}

    </header>
  )
}

export default Navbar
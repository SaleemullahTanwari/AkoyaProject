import { createContext, useContext, useEffect, useState } from 'react'

const translations = {
  en: {
    home: 'Home',
    services: 'Services',
    about: 'About',
    vision: 'Vision & Mission',
    contact: 'Contact',
    login: 'Client Login',
    book: 'Book Now',
    switchLang: 'العربية',
    toggleMenu: 'Toggle menu',
    logoAlt: 'Akoya Luxury Laundry',
  },
  ar: {
    home: 'الرئيسية',
    services: 'خدماتنا',
    about: 'من نحن',
    vision: 'الرؤية والرسالة',
    contact: 'اتصل بنا',
    login: 'دخول العملاء',
    book: 'احجز الآن',
    switchLang: 'English',
    toggleMenu: 'القائمة',
    logoAlt: 'أكويا للغسيل الفاخر',
  },
}

// Google Translate ko batane ke liye cookie set / clear karna
const setGoogleCookie = (lang) => {
  const host = window.location.hostname
  if (lang === 'ar') {
    document.cookie = 'googtrans=/en/ar; path=/'
    document.cookie = `googtrans=/en/ar; path=/; domain=${host}`
  } else {
    const past = 'expires=Thu, 01 Jan 1970 00:00:00 GMT'
    document.cookie = `googtrans=; ${past}; path=/`
    document.cookie = `googtrans=; ${past}; path=/; domain=${host}`
  }
}

const LanguageContext = createContext(null)

export const LanguageProvider = ({ children }) => {
  const [lang] = useState(() => {
    try {
      return localStorage.getItem('lang') || 'en'
    } catch {
      return 'en'
    }
  })

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  // Language badalne par page reload hota hai taake poori site translate ho
  const toggleLang = () => {
    const next = lang === 'en' ? 'ar' : 'en'
    try {
      localStorage.setItem('lang', next)
    } catch {
      /* ignore */
    }
    setGoogleCookie(next)
    window.location.reload()
  }

  const t = (key) => translations[lang][key] ?? translations.en[key] ?? key

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider')
  }
  return ctx
}
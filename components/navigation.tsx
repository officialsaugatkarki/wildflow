"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Experiences", href: "/experiences" },
    { name: "Food & Stay", href: "/food-stay" },
    { name: "Pricing", href: "/pricing" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ]

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: isScrolled ? 1 : 0, y: isScrolled ? 0 : -20 }}
      transition={{ duration: 0.3 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 safe-area-inset mobile-sticky overflow-x-hidden w-full ${
        isScrolled ? "bg-white/95 backdrop-blur-sm shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container-max max-w-full">
        <div className="flex items-center justify-between h-16 sm:h-18 min-h-[4rem]">
          {/* Logo */}
          <Link 
            href="/" 
            className="font-serif text-lg sm:text-xl font-bold text-green-800 hover:text-green-600 transition-colors"
          >
            Wildflow
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm lg:text-base text-stone-700 hover:text-green-700 transition-colors duration-200 font-medium whitespace-nowrap"
              >
                {item.name}
              </Link>
            ))}
            <Link href="/book" className="btn-primary text-sm lg:text-base whitespace-nowrap">
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="md:hidden p-3 text-stone-700 hover:text-green-700 transition-colors rounded-lg hover:bg-stone-100 min-h-[44px] min-w-[44px] flex items-center justify-center touch-target mobile-loading"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            type="button"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white/98 backdrop-blur-sm border-t border-stone-200 shadow-lg overflow-hidden w-full max-w-full"
          >
            <div className="px-4 py-4 space-y-2 max-h-[calc(100vh-5rem)] overflow-y-auto mobile-container">
              {navItems.map((item, index) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="mobile-nav-item text-stone-700 hover:text-green-700 transition-colors duration-200 font-medium rounded-md hover:bg-stone-50 text-base break-words w-full block"
                  onClick={() => setIsOpen(false)}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-3">
                <Link 
                  href="/book" 
                  className="block btn-primary text-center w-full mobile-nav-item" 
                  onClick={() => setIsOpen(false)}
                >
                  Book Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}

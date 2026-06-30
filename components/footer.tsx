import Link from "next/link"
import { Instagram, Facebook, Phone, Mail, MapPin, Heart } from "lucide-react"

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 256 256"
    fill="currentColor"
    className={props.className}
    {...props}
  >
    <path d="M232 64.8v31.4c-13.5 0-26.6-4.2-37.2-11.9v51.2c0 49.4-40 89.5-89.4 89.5-20.5 0-39.5-6.8-55-18.2-2.3-1.7-4.5-3.6-6.6-5.6l.1-.1c-10.8-10.6-18.7-24.1-22.4-39.3-1.5-6-2.3-12.3-2.3-18.8C19.1 110.5 61.8 68 114.5 68h20.3v34.5h-20.3c-27.7 0-50.2 22.5-50.2 50.2 0 2.3.2 4.6.5 6.8 3.3 21.3 21.8 37.6 44.1 37.6 25.7 0 46.6-20.9 46.6-46.6V24h34.5c0 22.6 18.3 40.8 40.8 40.8z" />
  </svg>
)

export function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-200 overflow-x-hidden">
      {/* Main Footer */}
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Brand & Story */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-2xl sm:text-3xl text-white mb-3 sm:mb-4 break-words">Wildflow</h3>
            <p className="text-stone-400 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base break-words">
              A homestay made with love, not luxury. Where the jungle feels like home and every guest becomes family.
              Experience authentic Nepali hospitality in the heart of Chitwan.
            </p>
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <a
                href="https://www.instagram.com/hariwild.yoga/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 hover:text-white transition-colors p-2 bg-stone-800 rounded-full hover:bg-green-600"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a
                href="https://www.instagram.com/wildflow_yoga_safari/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 hover:text-white transition-colors p-2 bg-stone-800 rounded-full hover:bg-green-600"
                aria-label="Instagram Experiences"
              >
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a
                href="https://www.facebook.com/hari.adhikari.587268"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 hover:text-white transition-colors p-2 bg-stone-800 rounded-full hover:bg-green-600"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a
                href="https://www.tiktok.com/@harryadhikari79"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 hover:text-white transition-colors p-2 bg-stone-800 rounded-full hover:bg-green-600"
                aria-label="TikTok"
              >
                <TikTokIcon className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="sm:col-span-1">
            <h4 className="font-semibold text-white mb-4 sm:mb-6 text-sm sm:text-base">Explore</h4>
            <ul className="space-y-2 sm:space-y-3">
              {[
                { href: "/about", label: "Our Story" },
                { href: "/experiences", label: "Jungle Experiences" },
                { href: "/food-stay", label: "Food & Stay" },
                { href: "/pricing", label: "Pricing" },
                { href: "/gallery", label: "Gallery" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-stone-400 hover:text-white transition-colors flex items-center group text-sm sm:text-base break-words"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="sm:col-span-1">
            <h4 className="font-semibold text-white mb-4 sm:mb-6 text-sm sm:text-base">Contact</h4>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-green-400 mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-stone-300 text-sm sm:text-base break-words">Meghauli, Chitwan</p>
                  <p className="text-stone-300 text-sm sm:text-base break-words">Nepal</p>
                  <p className="text-stone-500 text-xs sm:text-sm mt-1 break-words">Near Chitwan National Park</p>
                </div>
              </li>
              <li className="flex items-start sm:items-center">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-green-400 mr-2 sm:mr-3 mt-0.5 sm:mt-0 flex-shrink-0" />
                <div>
                  <p className="text-stone-300 text-sm sm:text-base break-words">+977 984-5802376</p>
                  <p className="text-stone-500 text-xs sm:text-sm break-words">WhatsApp available</p>
                </div>
              </li>
              <li className="flex items-start sm:items-center">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-green-400 mr-2 sm:mr-3 mt-0.5 sm:mt-0 flex-shrink-0" />
                <a 
                  href="mailto:hariadhikari06@gmail.com" 
                  className="text-stone-300 hover:text-white transition-colors text-sm sm:text-base break-all"
                >
                  hariadhikari06@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-stone-800 mt-8 sm:mt-12 pt-6 sm:pt-8">
          <div className="max-w-md mx-auto text-center">
            <h4 className="font-serif text-lg sm:text-xl text-white mb-3 sm:mb-4 break-words">Stay Connected</h4>
            <p className="text-stone-400 mb-4 sm:mb-6 text-sm sm:text-base break-words">
              Get updates about our family, seasonal experiences, and special offers.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-3 py-2 sm:px-4 sm:py-2 bg-stone-800 border border-stone-700 rounded-lg text-white placeholder-stone-500 focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm sm:text-base"
              />
              <button className="px-4 py-2 sm:px-6 sm:py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm sm:text-base whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-stone-800 bg-stone-950">
        <div className="container-max py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center text-stone-400 text-xs sm:text-sm text-center sm:text-left">
              <span className="break-words">© {new Date().getFullYear()} Wildflow Jungle Yoga Safari Homestay</span>
              <span className="hidden sm:inline mx-2">•</span>
              <span className="flex items-center justify-center mt-1 sm:mt-0">
                Made with <Heart className="w-3 h-3 sm:w-4 sm:h-4 mx-1 text-red-400" /> by the Adhikari Family
              </span>
            </div>
            <div className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm">
              <Link href="/privacy" className="text-stone-400 hover:text-white transition-colors break-words">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-stone-400 hover:text-white transition-colors break-words">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

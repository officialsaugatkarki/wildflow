import Link from "next/link"
import { Instagram, Youtube, Phone, Mail, MapPin, Heart } from "lucide-react"

export function EnhancedFooter() {
  return (
    <footer className="bg-stone-900 text-stone-200">
      {/* Main Footer */}
      <div className="container-max section-padding">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Story */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-3xl text-white mb-4">Wildflow</h3>
            <p className="text-stone-400 mb-6 leading-relaxed">
              A homestay made with love, not luxury. Where the jungle feels like home and every guest becomes family.
              Experience authentic Nepali hospitality in the heart of Chitwan.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com/wildflow"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 hover:text-white transition-colors p-2 bg-stone-800 rounded-full hover:bg-green-600"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com/wildflow"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 hover:text-white transition-colors p-2 bg-stone-800 rounded-full hover:bg-green-600"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-6">Explore</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-stone-400 hover:text-white transition-colors flex items-center group"
                >
                  <span className="group-hover:translate-x-1 transition-transform">Our Story</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/experiences"
                  className="text-stone-400 hover:text-white transition-colors flex items-center group"
                >
                  <span className="group-hover:translate-x-1 transition-transform">Jungle Experiences</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/food-stay"
                  className="text-stone-400 hover:text-white transition-colors flex items-center group"
                >
                  <span className="group-hover:translate-x-1 transition-transform">Food & Stay</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-stone-400 hover:text-white transition-colors flex items-center group"
                >
                  <span className="group-hover:translate-x-1 transition-transform">Pricing</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="text-stone-400 hover:text-white transition-colors flex items-center group"
                >
                  <span className="group-hover:translate-x-1 transition-transform">Gallery</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="font-semibold text-white mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-stone-300">Meghauli, Chitwan</p>
                  <p className="text-stone-300">Nepal</p>
                  <p className="text-stone-500 text-sm mt-1">Near Chitwan National Park</p>
                </div>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                <div>
                  <p className="text-stone-300">+977 98XXXXXXXX</p>
                  <p className="text-stone-500 text-sm">WhatsApp available</p>
                </div>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                <a href="mailto:info@wildflow.com" className="text-stone-300 hover:text-white transition-colors">
                  info@wildflow.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-stone-800 mt-12 pt-8">
          <div className="max-w-md mx-auto text-center">
            <h4 className="font-serif text-xl text-white mb-4">Stay Connected</h4>
            <p className="text-stone-400 mb-6">
              Get updates about our family, seasonal experiences, and special offers.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-2 bg-stone-800 border border-stone-700 rounded-lg text-white placeholder-stone-500 focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-stone-800 bg-stone-950">
        <div className="container-max py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center text-stone-400 text-sm">
              <span>© {new Date().getFullYear()} Wildflow Jungle Yoga Safari Homestay</span>
              <span className="mx-2">•</span>
              <span className="flex items-center">
                Made with <Heart className="w-4 h-4 mx-1 text-red-400" /> by the Adhikari Family
              </span>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/privacy" className="text-stone-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-stone-400 hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

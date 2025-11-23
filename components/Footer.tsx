import Link from 'next/link'
import { MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-300 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,68,68,0.1),transparent_50%)]" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-full relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">AL JOYS</h3>
            <p className="text-sm mb-4">
              AL Joys Trading, Contracting & Services is a leading provider of comprehensive business solutions in Qatar. We are dedicated to delivering excellence and building lasting partnerships with our clients.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary-400 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-primary-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary-400 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-primary-400 transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-primary-400 transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services/civil-construction" className="hover:text-primary-400 transition-colors">
                  Civil Construction
                </Link>
              </li>
              <li>
                <Link href="/services/facility-management" className="hover:text-primary-400 transition-colors">
                  Facility Management
                </Link>
              </li>
              <li>
                <Link href="/services/manpower" className="hover:text-primary-400 transition-colors">
                  Manpower Solutions
                </Link>
              </li>
              <li>
                <Link href="/services/biomedical" className="hover:text-primary-400 transition-colors">
                  Biomedical Trading
                </Link>
              </li>
              <li>
                <Link href="/services/recycling" className="hover:text-primary-400 transition-colors">
                  Recycling Division
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span className="text-sm">
                  P.O. Box 18449, C Ring Road,<br />
                  Abdulla Al Kuwari Bldg., Bldg 348, 2nd flr.,<br />
                  Office 14, Al Muntazah, Doha-Qatar
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="flex-shrink-0" />
                <span className="text-sm">+974 44318992</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="flex-shrink-0" />
                <span className="text-sm">+974 44319378</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="flex-shrink-0" />
                <span className="text-sm">info@aljoys.qa</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p className="mb-2">
            Copyright © {new Date().getFullYear()} AL Joys Trading, Contracting & Services. All rights reserved.
          </p>
          <p>
            Powered by{' '}
            <a 
              href="https://www.kacof.tech" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary-400 hover:text-primary-300 transition-colors"
            >
              Kacof (www.kacof.tech)
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}


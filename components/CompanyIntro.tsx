'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function CompanyIntro() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary-500 via-primary-600 to-secondary-500 p-1 shadow-2xl hover:shadow-primary-500/50 transition-shadow duration-300">
              <div className="w-full h-full bg-white rounded-3xl flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-50/0 to-secondary-50/0 group-hover:from-primary-50/30 group-hover:to-secondary-50/30 transition-all duration-300" />
                <div className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent text-center relative z-10 group-hover:scale-105 transition-transform duration-300">
                  AL JOYS
                </div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,68,68,0.1),transparent_70%)]" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-primary-600 font-semibold mb-3 uppercase tracking-wide text-sm">About Us</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-5 leading-tight">
              Your Trusted Partner for Excellence in Qatar
            </h2>
            <p className="text-gray-600 text-base sm:text-lg mb-5 leading-relaxed">
              AL Joys Trading, Contracting & Services is a leading provider of comprehensive business solutions in Qatar. We deliver excellence through quality service, innovative solutions, and unwavering commitment to client success.
            </p>
            <p className="text-gray-600 text-base sm:text-lg mb-6 leading-relaxed">
              Every project is custom-tailored to meet your unique requirements, backed by a culture of integrity, transparency, and professional excellence.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-all group shadow-lg hover:shadow-xl"
            >
              <span>Discover More</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}


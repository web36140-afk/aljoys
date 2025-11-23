'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Building2, Warehouse, Hotel, GraduationCap, Heart, ShoppingBag } from 'lucide-react'

const partners = [
  { name: 'Construction Companies', icon: Building2, count: 150 },
  { name: 'Industrial Facilities', icon: Warehouse, count: 85 },
  { name: 'Hotels & Resorts', icon: Hotel, count: 45 },
  { name: 'Educational Institutions', icon: GraduationCap, count: 60 },
  { name: 'Healthcare Facilities', icon: Heart, count: 40 },
  { name: 'Commercial Centers', icon: ShoppingBag, count: 75 },
]

export default function Partners() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section className="py-16 sm:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 px-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Serving diverse industries across Qatar with trusted expertise
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {partners.map((partner, index) => {
            const IconComponent = partner.icon
            if (!IconComponent) {
              console.error(`Icon component is undefined for partner: ${partner.name}`)
              return null
            }
            return (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all duration-300 text-center group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-sm font-semibold text-gray-900 mb-2">{partner.name}</h3>
                <p className="text-2xl font-bold text-primary-600">{partner.count}+</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}


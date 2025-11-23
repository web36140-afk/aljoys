'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'
import { ArrowRight, Building2, Users, Wrench, Home, Recycle, Heart, Gauge, Building } from 'lucide-react'

const services = [
  {
    icon: Building,
    title: 'Civil Construction',
    description: 'We consistently deliver excellence in construction projects with quality, precision, and professional expertise.',
    href: '/services/civil-construction',
    color: 'from-blue-500 to-blue-700',
  },
  {
    icon: Users,
    title: 'Manpower Supply',
    description: 'We provide comprehensive workforce solutions including Unskilled, Semi-Skilled, and Skilled professionals for all your business needs.',
    href: '/services/manpower',
    color: 'from-orange-500 to-orange-700',
  },
  {
    icon: Wrench,
    title: 'Facility Management',
    description: 'Creating a maintained, efficient working environment with comprehensive facility services.',
    href: '/services/facility-management',
    color: 'from-green-500 to-green-700',
  },
  {
    icon: Home,
    title: 'Real Estate',
    description: 'Whether you are looking to buy, rent or sell, we provide comprehensive real estate solutions.',
    href: '/services/real-estate',
    color: 'from-purple-500 to-purple-700',
  },
  {
    icon: Recycle,
    title: 'Recycle Division',
    description: 'We are engaged in Metal & Non Metal Scrap Processing with sustainable practices.',
    href: '/services/recycling',
    color: 'from-emerald-500 to-emerald-700',
  },
  {
    icon: Heart,
    title: 'Biomedical Trading',
    description: 'Intended to fulfil the complete requirements of Healthcare facilities and professionals.',
    href: '/services/biomedical',
    color: 'from-red-500 to-red-700',
  },
  {
    icon: Gauge,
    title: 'Pipes & Fittings',
    description: 'High-quality PPR, PVC pipes & fittings, valves, and welding machines for all applications.',
    href: '/products',
    color: 'from-cyan-500 to-cyan-700',
  },
  {
    icon: Building2,
    title: 'Backfill Trading',
    description: 'We provide a comprehensive range of industrial and commercial material supply services with reliable delivery and quality assurance.',
    href: '/services/excavation',
    color: 'from-teal-500 to-teal-700',
  },
]

export default function ServicesShowcase() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 px-4">
            Our Services
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Comprehensive professional solutions tailored to your business needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const IconComponent = service.icon
            if (!IconComponent) {
              console.error(`Icon component is undefined for service: ${service.title}`)
              return null
            }
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link href={service.href}>
                  <div className="group bg-white rounded-2xl p-6 h-full shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-primary-300 relative overflow-hidden cursor-pointer">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-50/0 to-secondary-50/0 group-hover:from-primary-50/50 group-hover:to-secondary-50/50 transition-all duration-300" />
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg group-hover:shadow-xl`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors relative z-10">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed relative z-10 line-clamp-3">
                      {service.description}
                    </p>
                    <div className="flex items-center text-primary-600 font-semibold text-sm group-hover:translate-x-2 transition-transform relative z-10">
                      <span>Explore</span>
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}


'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'
import { ArrowRight, Building, Users, Wrench, Home, Recycle, Heart, Building2, Truck } from 'lucide-react'

const services = [
  {
    icon: Building,
    title: 'Civil Construction',
    description: 'We consistently deliver excellence in construction projects with quality, precision, and professional expertise. We undertake projects in all fields of construction with full technical quality skills and comprehensive financial support.',
    href: '/services/civil-construction',
    features: ['EPIC Projects', 'Educational Buildings', 'Mosques', 'Industrial Warehouses', 'Hotel & Resorts'],
  },
  {
    icon: Users,
    title: 'Manpower Solution Provider',
    description: 'We provide comprehensive workforce solutions including Unskilled, Semi-Skilled, and Skilled professionals for all your business needs. Our manpower leasing services are available for both long-term and short-term projects.',
    href: '/services/manpower',
    features: ['Unskilled Labor', 'Semi-Skilled Workers', 'Skilled Professionals', 'Technical Staff', 'Management Personnel'],
  },
  {
    icon: Wrench,
    title: 'Facility Management',
    description: 'Creating a maintained, efficient working environment with comprehensive facility services. We provide a single point of contact for all your facility needs.',
    href: '/services/facility-management',
    features: ['Cleaning Services', 'Preventive Maintenance', 'Security Services', 'Help Desk Management', 'Janitorial Services'],
  },
  {
    icon: Home,
    title: 'Real Estate Division',
    description: 'Whether you are looking to buy, rent, or sell, we provide comprehensive real estate solutions. AL Joys Real Estate Division aims to be the pillar of success in the real estate business with professional expertise and exceptional service.',
    href: '/services/real-estate',
    features: ['Property Sales', 'Rental Services', 'Property Management', 'Real Estate Consulting', 'Investment Opportunities'],
  },
  {
    icon: Recycle,
    title: 'Recycling Division',
    description: 'We are engaged in Metal & Non Metal Scrap Processing with sustainable practices. Our recycling division contributes to environmental sustainability.',
    href: '/services/recycling',
    features: ['Metal Scrap Processing', 'Non-Metal Scrap', 'Waste Management', 'Sustainable Solutions', 'Environmental Compliance'],
  },
  {
    icon: Heart,
    title: 'Biomedical Trading',
    description: 'Intended to fulfil the complete requirements of Healthcare facilities and professionals. We supply high-quality biomedical equipment and supplies.',
    href: '/services/biomedical',
    features: ['Medical Equipment', 'Healthcare Supplies', 'Laboratory Equipment', 'Hospital Furniture', 'Medical Consumables'],
  },
  {
    icon: Building2,
    title: 'Excavation & Earthwork',
    description: 'We provide a comprehensive range of industrial and commercial material supply services including excavation, earthwork, and backfilling materials with reliable delivery and quality assurance.',
    href: '/services/excavation',
    features: ['Excavation Services', 'Earthwork', 'Backfilling Materials', 'Material Supply', 'Site Preparation'],
  },
  {
    icon: Truck,
    title: 'Agro & Dairy Products',
    description: 'Comprehensive supply of agricultural and dairy products to meet the needs of various industries and consumers in Qatar.',
    href: '/services/agro-dairy',
    features: ['Agricultural Products', 'Dairy Products', 'Fresh Produce', 'Quality Assurance', 'Timely Delivery'],
  },
]

export default function ServicesPage() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 px-4 break-words">Our Services</h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-100 px-4">
              Comprehensive solutions tailored to meet your project requirements with excellence and precision.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon
              return (
                <motion.div
                  key={service.title}
                  ref={ref}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full -mr-16 -mt-16 opacity-0 group-hover:opacity-50 transition-opacity" />
                  <div className="relative z-10">
                    <div className="flex items-start space-x-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">{service.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 bg-primary-600 rounded-full mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                    <Link
                      href={service.href}
                      className="inline-flex items-center space-x-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors group"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              )
            })}
            </div>
        </div>
      </section>
    </div>
  )
}


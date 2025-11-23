'use client'

import { useParams, notFound } from 'next/navigation'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

const serviceDetails: Record<string, {
  title: string
  description: string
  fullDescription: string
  features: string[]
  image?: string
}> = {
  'civil-construction': {
    title: 'Civil Construction',
    description: 'Delivering excellence in construction projects',
    fullDescription: 'AL Joys consistently delivers excellence in construction projects with quality, precision, and professional expertise. We undertake projects in all fields of construction with full technical quality skills and comprehensive financial support. Our team of qualified engineers ensures that every project meets the highest standards of quality, safety, and client satisfaction.',
    features: [
      'EPIC Projects',
      'Educational Buildings',
      'Mosques',
      'Industrial Warehouses',
      'Hotel & Resorts Buildings',
      'Fire Stations',
      'Substations',
      'High-Rise/Office Buildings',
      'Fuel Stations & Fahes',
      'Plant Shutdown',
      'Control & Telecom Towers',
      'Sports Facilities',
      'Infrastructure',
      'Residential Units',
    ],
  },
  'facility-management': {
    title: 'Facility Management',
    description: 'Comprehensive facility management solutions',
    fullDescription: 'Creating a maintained, efficient working environment is usually one of the largest overheads facing a company. At AL Joys, our aim is to provide you with comprehensive facilities management services to improve the daily running of your workplace and to reflect the professional image you want to create. We ensure seamless operations and optimal facility performance.',
    features: [
      'Cleaning Services',
      'Planned Preventative Maintenance',
      'Security Services',
      'Post Room Services',
      'Switch-board / Help desk management',
      'Handyman, janitorial services',
      'Internal office moves',
      'Relocations',
    ],
  },
  'manpower': {
    title: 'Manpower Solution Provider',
    description: 'Comprehensive workforce solutions',
    fullDescription: 'AL Joys provides comprehensive workforce solutions including Unskilled, Semi-Skilled, and Skilled professionals for all your business needs. We offer flexible manpower leasing services for both long-term and short-term projects, tailored to meet specific client requirements with quality assurance and professional management.',
    features: [
      'Unskilled Labor Supply',
      'Semi-Skilled Workers',
      'Skilled Professionals',
      'Technical Staff',
      'Management Personnel',
      'Long-term Contracts',
      'Short-term Projects',
      'Flexible Workforce Solutions',
    ],
  },
  'real-estate': {
    title: 'Real Estate Division',
    description: 'Comprehensive real estate solutions',
    fullDescription: 'Whether you are looking to buy, rent, or sell, we provide comprehensive real estate solutions. AL Joys Real Estate Division aims to be the pillar of success in the real estate business. We offer professional services for all your property needs, including property management, investment consulting, and market analysis to help you make informed decisions.',
    features: [
      'Property Sales',
      'Rental Services',
      'Property Management',
      'Real Estate Consulting',
      'Investment Opportunities',
      'Property Valuation',
      'Legal Documentation Support',
      'Property Inspection Services',
    ],
  },
  'recycling': {
    title: 'Recycling Division',
    description: 'Sustainable waste management solutions',
    fullDescription: 'We are engaged in Metal & Non Metal Scrap Processing with sustainable practices. Our recycling division contributes to environmental sustainability while providing efficient waste management solutions for businesses.',
    features: [
      'Metal Scrap Processing',
      'Non-Metal Scrap Processing',
      'Waste Management',
      'Sustainable Solutions',
      'Environmental Compliance',
      'Scrap Collection Services',
      'Recycling Consultation',
      'Eco-friendly Practices',
    ],
  },
  'biomedical': {
    title: 'Bio Medical Trading',
    description: 'Complete healthcare solutions',
    fullDescription: 'Intended to fulfil the complete requirements of Healthcare facilities and professionals. We supply high-quality biomedical equipment and supplies to hospitals, clinics, and medical institutions across Qatar.',
    features: [
      'Medical Equipment Supply',
      'Healthcare Supplies',
      'Laboratory Equipment',
      'Hospital Furniture',
      'Medical Consumables',
      'Diagnostic Equipment',
      'Surgical Instruments',
      'After-sales Support',
    ],
  },
  'excavation': {
    title: 'Excavation & Earthwork',
    description: 'Comprehensive earthwork and material supply',
    fullDescription: 'AL Joys provides a comprehensive range of industrial and commercial material supply services including excavation, earthwork, and backfilling materials. We ensure timely delivery, quality materials, and competitive pricing for all construction projects, backed by our extensive network of suppliers and logistics expertise.',
    features: [
      'Excavation Services',
      'Earthwork Operations',
      'Backfilling Materials',
      'Material Supply',
      'Site Preparation',
      'Land Clearing',
      'Grading Services',
      'Soil Testing',
    ],
  },
  'agro-dairy': {
    title: 'Agro & Dairy Products',
    description: 'Quality agricultural and dairy products',
    fullDescription: 'Comprehensive supply of agricultural and dairy products to meet the needs of various industries and consumers in Qatar. We ensure quality assurance and timely delivery of fresh produce and dairy items.',
    features: [
      'Agricultural Products',
      'Dairy Products',
      'Fresh Produce',
      'Quality Assurance',
      'Timely Delivery',
      'Cold Chain Management',
      'Bulk Supply',
      'Custom Orders',
    ],
  },
}

export default function ServiceDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const service = serviceDetails[slug]
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  if (!service) {
    notFound()
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <Link
              href="/services"
              className="inline-flex items-center space-x-2 text-white/80 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Services</span>
            </Link>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 px-4 break-words">{service.title}</h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-100 px-4">{service.description}</p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-full">
          <div className="max-w-4xl mx-auto">
            <motion.div
              ref={ref}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                {service.fullDescription}
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Services Include:</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {service.features.map((feature, index) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className="flex items-center space-x-3 bg-gradient-to-r from-gray-50 to-white rounded-xl p-4 border border-gray-100 hover:border-primary-200 hover:shadow-md transition-all duration-300 group"
                  >
                    <div className="w-3 h-3 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex-shrink-0 group-hover:scale-125 transition-transform" />
                    <span className="text-gray-700 group-hover:text-primary-600 transition-colors font-medium">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <div className="bg-gradient-to-br from-primary-50 via-white to-secondary-50 rounded-2xl p-8 border-2 border-primary-200 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary-200/30 to-secondary-200/30 rounded-full -mr-20 -mt-20" />
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Interested in Our Services?</h3>
                  <p className="text-gray-700 mb-6">
                    Contact us today to discuss how we can help with your project requirements. Our expert team is ready to assist you.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-block bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-primary-700 hover:to-secondary-700 transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transform"
                  >
                    Get in Touch
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}


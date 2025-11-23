'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Gauge, Wrench, Settings, Download } from 'lucide-react'

const products = [
  {
    category: 'PPR, PVC Pipes & Fittings',
    items: ['PPR Pipes', 'PVC Pressure Pipes', 'PVC Drainage Pipes', 'UPVC Fittings', 'High Pressure Fittings'],
  },
  {
    category: 'Threaded Fittings',
    items: ['Steel Threaded Fittings', 'Brass Fittings', 'Stainless Steel Fittings'],
  },
  {
    category: 'PPR Valves',
    items: ['Ball Valves', 'Gate Valves', 'Check Valves', 'Butterfly Valves'],
  },
  {
    category: 'PPR Welding Machine',
    items: ['Portable Welding Machines', 'Industrial Welding Equipment', 'Welding Accessories'],
  },
  {
    category: 'Sanitary Fittings',
    items: ['Floor Traps', 'Anti-Insect Traps', 'Rat Protection Traps', 'Stainless Steel Covers'],
  },
  {
    category: 'Building Materials',
    items: ['Fire Rated Doors', 'Normal Flush Doors', 'Roofing Tiles', 'Fasteners', 'Power Tools'],
  },
]

export default function ProductsPage() {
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
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 px-4 break-words">Our Products</h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-100 px-4">
              High-quality building materials and MEP solutions from world-class manufacturers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* MEP Division */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              ref={ref}
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">MEP Division</h2>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                AL Joys MEP division is a part of AL Joys Trading, Contracting & Services and one of the leading companies in supplying world-class 
                and high tech solutions to a growing list of satisfied clients.
              </p>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                Our qualified, competent and highly skilled engineers comply with the latest industry standards of quality, 
                safety, environment friendly while using innovative engineering solutions in the following areas:
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start text-gray-700">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mr-3 mt-2" />
                  Intelligent building management systems
                </li>
                <li className="flex items-start text-gray-700">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mr-3 mt-2" />
                  Home automation
                </li>
                <li className="flex items-start text-gray-700">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mr-3 mt-2" />
                  Building maintenance
                </li>
                <li className="flex items-start text-gray-700">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mr-3 mt-2" />
                  Heavy equipment installation
                </li>
                <li className="flex items-start text-gray-700">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mr-3 mt-2" />
                  All Mechanical, Electrical and Plumbing work
                </li>
              </ul>
              <p className="text-lg text-gray-600 leading-relaxed">
                AL Joys is committed to quality products, innovative designs, on-time supply, and professional installation 
                and excellent after sales support and maintenance.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 p-1">
                <div className="w-full h-full bg-gray-100 rounded-2xl flex items-center justify-center">
                  <Settings className="w-32 h-32 text-primary-600" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Product Categories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              AL Joys Building Materials division is fully committed to high-quality performance to ensure customer satisfaction and long-term partnerships.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.category}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full -mr-12 -mt-12 opacity-0 group-hover:opacity-50 transition-opacity" />
                <div className="relative z-10">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                      <Gauge className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">{product.category}</h3>
                  </div>
                  <ul className="space-y-2">
                    {product.items.map((item) => (
                      <li key={item} className="flex items-center text-gray-700 text-sm">
                        <div className="w-2 h-2 bg-primary-600 rounded-full mr-3 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-6">For Inquiries Please Contact</h2>
            <div className="max-w-2xl mx-auto space-y-4">
              <p className="text-xl">
                Showroom # 29 & 31, Building No:5, Barwa Village, Wakrah
              </p>
              <p className="text-xl">
                +974 5591 7717
              </p>
              <p className="text-xl">
                info@aljoys.qa
              </p>
              <a
                href="#"
                className="inline-flex items-center space-x-2 bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors mt-6"
              >
                <Download className="w-5 h-5" />
                <span>Download Brochure</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}


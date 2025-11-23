'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Store, Package, Award, Truck } from 'lucide-react'

const products = [
  'UPVC valves and high pressure fittings from Georg Fischer Techno Plastic, Italy',
  'PPR pipes and fittings from Turkey (+GF+ Hakan) for hot and cold Water',
  'Stainless steel Floor Trap cover with anti-insect & rat Protection trap from Germany',
  'PPR pipe cutter and welding machine - +GF+ Hakan and Candan from Turkey',
  'PE Compression Fittings',
  'Steel & Wooden Fire rated and normal flush doors',
  'Roofing Tiles',
  'Fasteners',
  'Power Tools',
  'Sanitary fittings & Fixtures',
  'All type of fabricated U-Pvc materials like Grease Trap, End cap, Puddle Flange, Long Radius bends etc.',
]

export default function ShopsPage() {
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
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 px-4 break-words">Building Materials</h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-100 px-4">
              AL Joys Building Materials is a division of AL Joys Trading, Contracting & Services, 
              a professionally managed company with extensive experience and expertise in the Qatar market.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-full">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <p className="text-xl text-gray-700 mb-6 leading-relaxed">
              We wish to take a few moments to introduce AL Joys Building Materials to your esteemed organization. 
              Below is a comprehensive overview of our company activities and performance, showcasing our commitment to excellence.
            </p>
            <p className="text-xl text-gray-700 leading-relaxed">
              AL Joys Building Materials is a division of AL Joys Trading, Contracting & Services, a professionally managed company 
              with extensive experience and deep understanding of the products and the Qatar industry. 
              We started as a dedicated supplier of PVC pressure & drainage pipes & fittings and have since built 
              strong business relationships with our esteemed clients by consistently providing quality products and prompt, reliable services.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                AL Joys is fully committed to high-quality performance to ensure customer satisfaction. Our approach 
                to business is built on partnership, which has earned us a wide spectrum of loyal customers across Qatar.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Continuous improvement is a way of life at AL Joys and underlines our commitment to be the best product 
                supplier to our valued clients and customers, always striving for excellence and innovation.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 p-1">
                <div className="w-full h-full bg-gray-100 rounded-2xl flex items-center justify-center">
                  <Store className="w-32 h-32 text-primary-600" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products & Services */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Products & Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Since our establishment, AL Joys Building Materials provides a comprehensive range of UPVC drainage pipes & fittings, 
              HP Pipes & Fittings, PPR, Copper, Pex pipes and fittings for hot and cold water application & HDPE Pipe and fittings.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { icon: Package, title: 'Quality Products', desc: 'Premium materials from trusted manufacturers' },
              { icon: Award, title: 'Expert Service', desc: 'Professional consultation and support' },
              { icon: Truck, title: 'Timely Delivery', desc: 'Fast and reliable shipping' },
              { icon: Store, title: 'Strategic Location', desc: 'Conveniently located in Al-Wakra' },
            ].map((item, index) => {
              const IconComponent = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-md text-center"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </motion.div>
              )
            })}
          </div>

          <div className="bg-white rounded-xl p-8 shadow-md">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Product Range</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {products.map((product, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="flex items-start space-x-3"
                >
                  <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700">{product}</p>
                </motion.div>
              ))}
            </div>
            <p className="mt-8 text-lg text-gray-700">
              AL Joys Building Materials division is strategically positioned in Al-Wakra, Barwa Village, reaching 
              its wide range of customers.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}


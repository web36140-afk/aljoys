'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, Shield, CheckCircle, Star } from 'lucide-react'

const awards = [
  {
    icon: Award,
    title: 'Quality Excellence',
    description: 'Recognized for outstanding quality management and service delivery',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    icon: Shield,
    title: 'Safety Certification',
    description: 'ISO certified safety standards and zero-incident record',
    color: 'from-blue-400 to-blue-600',
  },
  {
    icon: CheckCircle,
    title: 'Client Satisfaction',
    description: '100% client satisfaction rate with repeat business partnerships',
    color: 'from-green-400 to-emerald-600',
  },
  {
    icon: Star,
    title: 'Industry Recognition',
    description: 'Awarded for innovation and excellence in construction services',
    color: 'from-purple-400 to-pink-500',
  },
]

export default function Awards() {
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
            Certifications & Achievements
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Recognized excellence through certifications and industry achievements
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {awards.map((award, index) => {
            const IconComponent = award.icon
            return (
              <motion.div
                key={award.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 text-center group relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${award.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                <div className={`w-20 h-20 bg-gradient-to-br ${award.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg group-hover:shadow-xl`}>
                  <IconComponent className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">{award.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{award.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}


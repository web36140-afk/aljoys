'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, Users, Shield, Heart, Lightbulb, Clock } from 'lucide-react'

const features = [
  {
    icon: Award,
    title: 'Quality Excellence',
    description: 'Uncompromising quality and professional excellence in every project we undertake.',
  },
  {
    icon: Users,
    title: 'Community Impact',
    description: 'Building lasting relationships with clients, employees, and the community.',
  },
  {
    icon: Shield,
    title: 'Safety First',
    description: 'Safety is our top priority with continuous improvement and zero-incident commitment.',
  },
  {
    icon: Heart,
    title: 'Client-Centric',
    description: 'Exceptional customer service and integrity at the core of everything we do.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Cutting-edge solutions that exceed expectations and drive success.',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description: 'Reliable project completion on time and within budget, every time.',
  },
]

export default function WhyChooseUs() {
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
            Why Choose Us
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Delivering excellence through expertise, innovation, and unwavering commitment
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 relative overflow-hidden group cursor-pointer"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full -mr-16 -mt-16 opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg group-hover:shadow-xl relative z-10">
                <IconComponent className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors relative z-10">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed relative z-10 text-sm">
                {feature.description}
              </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}


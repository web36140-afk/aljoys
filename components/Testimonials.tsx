'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Quote, Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Ahmed Al-Mansoori',
    position: 'Project Manager',
    company: 'Qatar Construction Group',
    content: 'AL Joys has been an exceptional partner. Their professionalism and commitment to quality have exceeded our expectations on every project.',
    rating: 5,
  },
  {
    name: 'Sarah Al-Thani',
    position: 'Facilities Director',
    company: 'Doha Business Center',
    content: 'The facility management services provided by AL Joys are outstanding. They maintain our facilities to the highest standards with excellent response times.',
    rating: 5,
  },
  {
    name: 'Mohammed Al-Kuwari',
    position: 'Operations Manager',
    company: 'Qatar Industrial Solutions',
    content: 'We have been working with AL Joys for over two years. Their manpower solutions are reliable, and their team is always professional and skilled.',
    rating: 5,
  },
]

export default function Testimonials() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 px-4">
            What Our Clients Say
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Trusted by industry leaders across Qatar
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full -mr-16 -mt-16 opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
              <Quote className="w-12 h-12 text-primary-600 mb-4 relative z-10 opacity-80" />
              <div className="flex mb-4 relative z-10">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed relative z-10 italic text-sm">
                "{testimonial.content}"
              </p>
              <div className="relative z-10 pt-4 border-t border-gray-100">
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.position}</p>
                <p className="text-sm text-primary-600 font-semibold mt-1">{testimonial.company}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}


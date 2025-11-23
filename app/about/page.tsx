'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, Users, Shield } from 'lucide-react'

export default function AboutPage() {
  const [ref1, inView1] = useInView({ triggerOnce: true, threshold: 0.2 })
  const [ref2, inView2] = useInView({ triggerOnce: true, threshold: 0.2 })
  const [ref3, inView3] = useInView({ triggerOnce: true, threshold: 0.2 })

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
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 px-4 break-words">About AL Joys</h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-100 px-4">
              AL Joys Trading, Contracting & Services management considers quality as one of the cornerstones of our business. 
              Our reputation for quality has and will always be of exemplary status, setting industry standards in Qatar.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quality Commitment */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              ref={ref1}
              initial={{ opacity: 0, x: -50 }}
              animate={inView1 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <Award className="w-10 h-10 text-primary-600" />
                <h2 className="text-4xl font-bold text-gray-900">Quality Commitment</h2>
              </div>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                <strong>AL Joys</strong> serves as your trusted partner in providing comprehensive support services for your entire prestigious project. 
                AL Joys Trading, Contracting & Services is a dedicated and trusted partner providing all kinds of support services to complete your project successfully and on time.
              </p>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                Our services are custom-tailored as per the requirements of each client. Since our inception, AL Joys has been working diligently to exceed client expectations and build lasting relationships. 
                We believe that great success can only be achieved through an open, honest and productive culture.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We take pride in our expertise and workforce and our goal on every project is to achieve a 'win-win-win' outcome 
                for the client, employees and the community through a genuine dedication to safe, sustainable and responsible operations.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView1 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary-500 via-primary-600 to-secondary-500 p-1 shadow-2xl hover:shadow-primary-500/50 transition-shadow duration-300">
                <div className="w-full h-full bg-white rounded-3xl flex items-center justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-50/0 to-secondary-50/0 group-hover:from-primary-50/30 group-hover:to-secondary-50/30 transition-all duration-300" />
                  <Award className="w-32 h-32 text-primary-600 group-hover:scale-110 transition-transform duration-300 relative z-10" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Community */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView2 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="relative order-2 lg:order-1"
            >
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-secondary-500 via-secondary-600 to-primary-500 p-1 shadow-2xl hover:shadow-secondary-500/50 transition-shadow duration-300">
                <div className="w-full h-full bg-white rounded-3xl flex items-center justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-secondary-50/0 to-primary-50/0 group-hover:from-secondary-50/30 group-hover:to-primary-50/30 transition-all duration-300" />
                  <Users className="w-32 h-32 text-secondary-600 group-hover:scale-110 transition-transform duration-300 relative z-10" />
                </div>
              </div>
            </motion.div>
            <motion.div
              ref={ref2}
              initial={{ opacity: 0, x: 50 }}
              animate={inView2 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="order-1 lg:order-2"
            >
              <div className="flex items-center space-x-3 mb-6">
                <Users className="w-10 h-10 text-secondary-600" />
                <h2 className="text-4xl font-bold text-gray-900">Community</h2>
              </div>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                The way we do business and the impact we have upon the surroundings community is also a critical measure of our success. 
                We believe that all people deserve the best chance in life and are very proud to continue our support to the local community.
              </p>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                We are happy to be involved with and support local events that take place from time to time. 
                This enables us to spend time with, and support the interests and hobbies of our very own employees and others in the community.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our quality improvement process is based upon the principles of management-oriented planning, commitment, 
                and building of interpersonal relationships between clients and employees.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Safety */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              ref={ref3}
              initial={{ opacity: 0, x: -50 }}
              animate={inView3 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <Shield className="w-10 h-10 text-primary-600" />
                <h2 className="text-4xl font-bold text-gray-900">Safety</h2>
              </div>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                Safety is the primary focus of our working fundamentals. We strive daily to implement new fundamentals, 
                to increase the safety of our employees and our lives. Our employees hold value in their work, in their lives, and in their families.
              </p>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                We at <strong>AL Joys</strong> have had the pleasure of maintaining an impeccable safety record, 
                and we look forward to continuing these efforts for a safe future. This very idea is the base support 
                of investing time and effort into our safety program.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our fundamental belief in quality commitment is applied to all tasks. It applies to employees, procedures, equipment, 
                state of mind, and attitude. It is one of the bases that separates us from any other company.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView3 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 p-1">
                <div className="w-full h-full bg-gray-100 rounded-2xl flex items-center justify-center">
                  <Shield className="w-32 h-32 text-primary-600" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}


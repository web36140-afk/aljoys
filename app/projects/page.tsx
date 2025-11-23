'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Building2, GraduationCap, Warehouse, Hotel, Flame, Zap, Building, Trophy, Route, Home, MapPin } from 'lucide-react'

const projectTypes = [
  { icon: Building2, name: 'EPIC Projects', count: 150 },
  { icon: GraduationCap, name: 'Educational Buildings', count: 85 },
  { icon: MapPin, name: 'Mosques', count: 120 },
  { icon: Warehouse, name: 'Industrial Warehouses', count: 200 },
  { icon: Hotel, name: 'Hotel & Resorts Buildings', count: 45 },
  { icon: Flame, name: 'Fire Stations', count: 30 },
  { icon: Zap, name: 'Substations', count: 75 },
  { icon: Building, name: 'High-Rise/Office Buildings', count: 90 },
  { icon: Route, name: 'Fuel Stations & Fahes', count: 60 },
  { icon: Building2, name: 'Plant Shutdown', count: 40 },
  { icon: Building, name: 'Control & Telecom Towers', count: 25 },
  { icon: Trophy, name: 'Sports Facilities', count: 35 },
  { icon: Route, name: 'Infrastructure', count: 180 },
  { icon: Home, name: 'Residential Units', count: 300 },
]

export default function ProjectsPage() {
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
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 px-4 break-words">Our Projects</h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-100 px-4">
              AL Joys offers to undertake a comprehensive range of projects with extensive experience in EPIC Projects, Prime Contracting, 
              Construction Management, Traditional Contracting, and Maintenance Contracts. We deliver excellence across all project types.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Project Types */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-full">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">Project Portfolio</h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              We undertake projects in all fields of construction with full technical quality skills and finance supports.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {projectTypes.map((project, index) => {
              const IconComponent = project.icon
              if (!IconComponent) {
                console.error(`Icon component is undefined for project: ${project.name}`)
                return null
              }
              return (
                <motion.div
                  key={project.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-200 hover:border-primary-300 hover:shadow-xl transition-all duration-300 text-center group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-50/0 to-secondary-50/0 group-hover:from-primary-50/30 group-hover:to-secondary-50/30 transition-all duration-300" />
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 relative z-10">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xs sm:text-sm md:text-lg font-semibold text-gray-900 mb-2 break-words relative z-10 group-hover:text-primary-600 transition-colors">{project.name}</h3>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-primary-600 relative z-10">{project.count}+</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Contracts and Projects</h2>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                AL Joys offers to undertake a comprehensive range of projects and has extensive experience in engagement under most forms of Contract 
                for EPIC Projects, Prime Contracting / Construction Management, Traditional Contracting, Maintenance Contracts 
                & Plant Shutdown Contracts. Our expertise spans across various industries and project scales.
              </p>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                We also provide Technical / Skilled Manpower leasing and Various Equipment rentals for both long-term and short-term basis, tailored to meet specific client requirements with flexibility and reliability.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                AL Joys undertakes projects in all fields of construction with full technical quality skills, comprehensive financial support, and a commitment to delivering excellence on time and within budget.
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
                  <Building2 className="w-32 h-32 text-primary-600" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}


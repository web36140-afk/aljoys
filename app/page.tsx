'use client'

import Hero from '@/components/Hero'
import ServicesShowcase from '@/components/ServicesShowcase'
import Statistics from '@/components/Statistics'
import CompanyIntro from '@/components/CompanyIntro'
import WhyChooseUs from '@/components/WhyChooseUs'
import Process from '@/components/Process'
import Testimonials from '@/components/Testimonials'
import Partners from '@/components/Partners'
import Awards from '@/components/Awards'

export default function Home() {
  return (
    <div className="pt-20">
      <Hero />
      <ServicesShowcase />
      <Statistics />
      <CompanyIntro />
      <WhyChooseUs />
      <Process />
      <Awards />
      <Testimonials />
      <Partners />
    </div>
  )
}


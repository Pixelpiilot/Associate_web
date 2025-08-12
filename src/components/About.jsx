import React from 'react'
import { motion } from 'framer-motion'
import { FaBullseye, FaBolt, FaLock } from 'react-icons/fa'

export default function About(){
  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gradient">Our Mission</h2>
      </div>

      <motion.div
        className="mt-8 max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        <div className="card-professional p-6 sm:p-8 text-center">
          <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
            We aim to make financial advice accessible to everyone through instant, reliable, and personalized connections. Our platform bridges the gap between individuals seeking financial guidance and qualified advisors, creating meaningful partnerships that drive financial success.
          </p>
        </div>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-2 sm:px-0">
        {[{
          icon: <FaBullseye className="w-6 h-6 text-white" />, title: 'Personalized Matching', desc: 'AI-powered matching connects you with advisors that fit your financial goals and preferences.'
        },{
          icon: <FaBolt className="w-6 h-6 text-white" />, title: 'Instant Access', desc: 'Connect with qualified financial advisors in minutes. Get help when you need it.'
        },{
          icon: <FaLock className="w-6 h-6 text-white" />, title: 'Trusted Platform', desc: 'All advisors are vetted and certified. Your information is protected with bank-level security.'
        }].map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            className="card-professional p-6 sm:p-7 text-center h-full"
          >
            <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-gradient-to-r from-primary1 to-primary2 flex items-center justify-center">
              {item.icon}
            </div>
            <h4 className="text-base sm:text-lg font-semibold text-slate-900">{item.title}</h4>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
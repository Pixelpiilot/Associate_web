import React from 'react'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="pt-8 sm:pt-16 text-center px-4">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="relative mx-auto w-40 h-40 sm:w-48 sm:h-48">
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-r from-primary1/30 to-primary2/30 blur-2xl"
            aria-hidden
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.img
            src="/logo.png"
            alt="Associate logo"
            className="relative w-full h-full object-contain"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <h1 className="mt-6 text-[36px] sm:text-[54px] md:text-[62px] leading-[1.05] font-extrabold tracking-tight text-gradient">
          Associate
        </h1>
        <p className="mt-4 text-sm sm:text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Connecting you with the right financial advisor, anytime, anywhere.
        </p>

        <div className="mt-8">
          <motion.a
            href="#waitlist"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center rounded-full px-8 py-4 text-white font-semibold btn-primary btn-glow shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary1/20 text-base sm:text-lg"
          >
            Get Early Access
          </motion.a>
        </div>

        <div className="mt-8 flex items-center justify-center">
          <div className="w-5 h-8 rounded-full border border-slate-300 flex items-start justify-center p-1">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-400 scroll-cue" />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
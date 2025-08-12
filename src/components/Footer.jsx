import React from 'react'
import { motion } from 'framer-motion'

export default function Footer(){
  return (
    <motion.footer
      className="py-12 text-center text-sm text-slate-500 border-t border-slate-100"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="font-bold text-gradient text-lg">Associate</div>
      <div className="mt-1 text-slate-600">Connecting you with the right financial advisor</div>
      <div className="mt-6 text-xs text-slate-400">© 2025 Associate. All rights reserved.</div>
    </motion.footer>
  )
}
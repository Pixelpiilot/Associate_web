import React from 'react'
import Hero from './components/Hero'
import About from './components/About'
import SignupForm from './components/SignupForm'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased overflow-x-hidden">
      {/* background animated gradient */}
      <div className="absolute inset-0 -z-10 opacity-[0.07] animate-gradient"></div>

      {/* subtle particles */}
      <div className="absolute left-10 top-10 w-40 h-40 particle bg-primary1" style={{ animationDuration: '14s' }} />
      <div className="absolute right-10 bottom-24 w-56 h-56 particle bg-primary2" style={{ animationDuration: '12s' }} />

      <main className="container mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <Hero />
        <About />
        <SignupForm />
      </main>

      <Footer />
    </div>
  )
}
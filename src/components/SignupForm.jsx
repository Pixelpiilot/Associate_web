import React, { useState } from 'react'
import { motion } from 'framer-motion'

export default function SignupForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e){
    e.preventDefault()
    setLoading(true)
    setError('')

    try{
      const formData = new FormData()
      formData.append('name', name)
      formData.append('email', email)
      formData.append('phone', phone)
      formData.append('_subject', 'Associate - Notify me')

      const res = await fetch('https://formspree.io/f/xyzpoejk', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })

      const json = await res.json()
      if(res.ok){
        setSuccess(true)
        setName('')
        setEmail('')
        setPhone('')
      } else {
        setError(json.error || 'Something went wrong — please try again.')
      }
    } catch(err){
      console.error(err)
      setError('Network error — please try again later.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="waitlist" className="py-14 sm:py-20 px-4">
      <motion.div
        className="max-w-xl mx-auto card-professional p-6 sm:p-8"
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        <h3 className="text-3xl font-extrabold text-gradient text-center">Be the First to Know</h3>
        <p className="mt-2 text-sm text-slate-600 text-center">Join our waitlist and get early access to Associate when we launch.</p>

        {success ? (
          <div className="mt-6 p-4 rounded-md bg-green-50 text-green-800 text-center">🎉 Thanks! We’ll notify you when we launch.</div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
            <label className="sr-only">Name</label>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
              className="w-full px-4 py-3 input-professional focus:outline-none text-sm sm:text-base"
            />

            <label className="sr-only">Email</label>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 input-professional focus:outline-none text-sm sm:text-base"
            />

            <label className="sr-only">Phone</label>
            <input
              type="tel"
              placeholder="Phone (optional)"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              className="w-full px-4 py-3 input-professional focus:outline-none text-sm sm:text-base"
            />

            {error && <div className="text-sm text-red-600">{error}</div>}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 px-6 py-4 font-semibold rounded-full text-white btn-primary btn-glow hover:scale-[1.01] transition-transform disabled:opacity-60 text-sm sm:text-base"
            >
              {loading ? 'Sending…' : 'Notify Me When We Launch'}
            </button>
          </form>
        )}

        {/* Optional: Firebase integration hint

          // To save to Firestore instead of Formspree, initialize firebase and run
          // const docRef = await addDoc(collection(db, 'waitlist'), { name, email, phone, createdAt: serverTimestamp() })

        */}
      </motion.div>
    </section>
  )
}
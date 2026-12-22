import React, { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'

export default function Contact() {
  const form = useRef()
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  const sendEmail = (e) => {
    e.preventDefault()
    setSending(true)
    setStatus('')

    emailjs.sendForm('service_tfz2n7s', 'template_778zljc', form.current, '_XPFV5O5lLGIBNNch')
      .then(() => {
        setStatus('Thank you! Your message has been sent.')
        form.current.reset()
      })
      .catch((error) => {
        console.error(error)
        setStatus(`Not sent: ${error.text || 'please check your connection'}`)
      })
      .finally(() => setSending(false))
  }

  const field = 'w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-slate-400 outline-none focus:border-teal-400'

  return (
    <section id='contact' className='bg-slate-950 px-6 py-20 text-white'>
      <div className='mx-auto grid max-w-5xl gap-10 md:grid-cols-2'>
        <div>
          <h2 className='text-4xl font-bold'>Let's work together</h2>
          <p className='mt-4 text-slate-300'>Have a training or website project in mind? Send me a message.</p>
          <a href='mailto:ksubbagale@gmail.com' className='mt-6 block text-teal-300 hover:underline'>ksubbagale@gmail.com</a>
        </div>

        <form ref={form} onSubmit={sendEmail} className='space-y-4'>
          <input type='text' name='to_name' placeholder='Your name' required className={field} />
          <input type='email' name='user_name' placeholder='Your email' required className={field} />
          <textarea name='message' rows={5} placeholder='Your message' required className={field} />
          <button disabled={sending} className='w-full rounded-xl bg-gradient-to-r from-teal-400 to-sky-500 py-3 font-semibold text-slate-900 disabled:opacity-50'>
            {sending ? 'Sending...' : 'Send message'}
          </button>
          <p role='status' className='text-center text-sm'>{status}</p>
        </form>
      </div>
    </section>
  )
}
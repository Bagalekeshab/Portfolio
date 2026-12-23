import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import emailjs from '@emailjs/browser'

const packages = [
  { name: 'AI Basics', price: 'Rs 500 / hour', rate: 500, points: ['What is AI?', 'Best AI tools for different sectors', 'Basic AI for business', 'Live AI video generation demo'] },
  { name: 'Advanced AI', price: 'Rs 750 / hour', rate: 750, points: ['Advanced AI skills', 'Advanced AI for business', 'Automating everyday tasks', 'Hands-on practice with your own work'] },
  { name: 'Custom Class', price: 'Price on request', rate: 0, points: ['AI tools and prompts', 'AI video and video editing', 'Design and image generation', 'Python and more', 'You choose the hours'] },
]

export default function AIClass() {
  const [plan, setPlan] = useState(packages[0].name)
  const [hours, setHours] = useState(1)
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)
  const rate = packages.find((p) => p.name === plan).rate

  const choose = (name) => {
    setPlan(name)
    document.getElementById('join').scrollIntoView({ behavior: 'smooth' })
  }

  const join = (e) => {
    e.preventDefault()
    const form = e.target
    const data = new FormData(form)
    setSending(true)
    setStatus('')
    emailjs.send('service_tfz2n7s', 'template_778zljc', {
      to_name: data.get('name'),
      user_name: data.get('email'),
      message: `AI class request\nPackage: ${plan}\nHours: ${hours}\nWants to learn: ${data.get('topics')}`,
    }, '_XPFV5O5lLGIBNNch')
      .then(() => { setStatus('Thank you! I will contact you by email.'); form.reset() })
      .catch(() => setStatus('Not sent. Please email ksubbagale@gmail.com'))
      .finally(() => setSending(false))
  }

  const share = () => {
    if (navigator.share) navigator.share({ title: 'AI Class with Keshab', url: window.location.href }).catch(() => {})
    else navigator.clipboard.writeText(window.location.href).then(() => setStatus('Link copied!'))
  }

  const field = 'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900'

  return (
    <main className='min-h-screen bg-slate-950 px-6 py-12 text-white'>
      <div className='mx-auto max-w-5xl'>
        <Link to='/' className='text-teal-300'>← Home</Link>
        <header className='mt-8 text-center'>
          <h1 className='text-4xl font-extrabold md:text-6xl'>Join my AI Class</h1>
          <p className='mt-4 text-lg text-slate-300'>Learn practical AI for study, work and business.</p>
          <button onClick={share} className='mt-6 rounded-full border border-teal-300 px-5 py-2'>Share this page</button>
        </header>

        <section className='mt-12 grid gap-6 md:grid-cols-3'>
          {packages.map((p) => (
            <div key={p.name} className='flex flex-col rounded-3xl border border-white/10 bg-white/5 p-6'>
              <h2 className='text-2xl font-bold'>{p.name}</h2>
              <p className='mt-2 text-xl text-teal-300'>{p.price}</p>
              <ul className='mt-4 flex-1 list-disc space-y-2 pl-5 text-slate-300'>
                {p.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <button onClick={() => choose(p.name)} className='mt-6 rounded-full bg-teal-400 py-2 font-semibold text-slate-900'>Join us</button>
            </div>
          ))}
        </section>

        <section id='join' className='mx-auto mt-16 max-w-xl'>
          <h2 className='text-center text-3xl font-bold'>Book your class</h2>
          <form onSubmit={join} className='mt-6 space-y-4'>
            <input name='name' placeholder='Your name' required className={field} />
            <input name='email' type='email' placeholder='Your Gmail' required className={field} />
            <select value={plan} onChange={(e) => setPlan(e.target.value)} className={field} aria-label='Package'>
              {packages.map((p) => <option key={p.name}>{p.name}</option>)}
            </select>
            <label className='block'>How many hours?
              <input type='number' min='1' max='100' required value={hours} onChange={(e) => setHours(e.target.value)} className={field} />
            </label>
            <textarea name='topics' rows={4} placeholder='What do you want to learn?' required className={field} />
            {rate > 0 && <p className='text-teal-300'>Estimated fee: Rs {rate * hours}</p>}
            <button disabled={sending} className='w-full rounded-xl bg-teal-400 py-3 font-semibold text-slate-900 disabled:opacity-50'>
              {sending ? 'Sending...' : 'Join class'}
            </button>
          </form>
          <p role='status' className='mt-4 text-center'>{status}</p>
        </section>
      </div>
    </main>
  )
}
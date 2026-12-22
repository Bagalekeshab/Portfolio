import React, { useState } from 'react'

// Add new photos here (put the image files in the public folder)
const slides = [
  { image: 'pokhara.jpg', title: 'Photography: stories worth keeping' },
  { image: 'certificate.jpg', title: 'Certificate' },
  { image: 'tilicholake.jpg', title: 'Tilicho Lake' },
]

export default function Slider() {
  const [index, setIndex] = useState(0)
  const move = (step) => setIndex((index + step + slides.length) % slides.length)
  const { image, title } = slides[index]
  const arrow = 'absolute top-1/2 -translate-y-1/2 rounded-full bg-black/60 px-4 py-2 text-2xl text-white hover:bg-black'

  return (
    <section className='bg-slate-900 px-6 py-20 text-white'>
      <div className='relative mx-auto max-w-3xl'>
        <img src={image} alt={title} className='h-72 w-full rounded-2xl bg-slate-800 object-contain shadow-xl md:h-96' />
        <button onClick={() => move(-1)} aria-label='Previous photo' className={`${arrow} left-3`}>‹</button>
        <button onClick={() => move(1)} aria-label='Next photo' className={`${arrow} right-3`}>›</button>
      </div>
      <p className='mt-4 text-center text-xl font-semibold'>{title}</p>
      <p className='mt-1 text-center text-sm text-slate-400'>{index + 1} / {slides.length}</p>
    </section>
  )
}
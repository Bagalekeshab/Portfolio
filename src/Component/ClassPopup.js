import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function ClassPopup() {
  const [open, setOpen] = useState(() => !sessionStorage.getItem('classPopupSeen'))

  const close = () => {
    sessionStorage.setItem('classPopupSeen', 'yes')
    setOpen(false)
  }

  if (!open) return null

  return (
    <div className='fixed inset-0 flex items-center justify-center bg-black/70 px-6' style={{ zIndex: 100 }}>
      <div role='dialog' aria-modal='true' aria-label='AI Class' className='relative w-full max-w-md rounded-3xl bg-slate-900 p-8 text-center text-white shadow-2xl'>
        <button onClick={close} aria-label='Close' className='absolute right-4 top-3 text-3xl'>×</button>
        <h2 className='text-3xl font-extrabold'>Join my AI Class</h2>
        <p className='mt-3 text-slate-300'>Learn practical AI for study, work and business. From Rs 500 per hour.</p>
        <Link to='/ai-class' onClick={close} className='mt-6 inline-block rounded-full bg-teal-400 px-8 py-3 font-semibold text-slate-900'>
          View classes
        </Link>
      </div>
    </div>
  )
}
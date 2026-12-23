import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import posts from '../Post'
import Navbar from '../Component/Navbar'

export default function BlogPage() {
  const [filter, setFilter] = useState('All')
  const categories = ['All', ...new Set(posts.map((p) => p.category))]
  const shown = posts.filter((p) => filter === 'All' || p.category === filter)

  return (
    
    <main className='mx-auto max-w-5xl px-6 pt-32 pb-20'>
      <Navbar/>
      <h1 className='text-center text-5xl font-bold'>Blog</h1>
      <div className='mt-8 flex justify-center gap-3'>
        {categories.map((c) => (
          <button key={c} onClick={() => setFilter(c)}
            className={`rounded-full border border-teal-500 px-4 py-1 ${filter === c ? 'bg-teal-500 text-white' : ''}`}>
            {c}
          </button>
        ))}
      </div>
      <div className='mt-10 grid gap-8 md:grid-cols-3'>
        {shown.map((p) => (
          <Link key={p.slug} to={`/blog/${p.slug}`} className='overflow-hidden rounded-2xl shadow-xl transition hover:-translate-y-2'>
            <img src={p.image} alt={p.title} className='h-48 w-full object-cover' />
            <div className='p-5'>
              <p className='text-sm text-teal-500'>{p.category} · {p.date}</p>
              <h2 className='mt-2 text-xl font-semibold'>{p.title}</h2>
              <p className='mt-2 text-sm'>{p.summary}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  )
}
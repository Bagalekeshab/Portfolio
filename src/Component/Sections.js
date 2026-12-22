import React from 'react'

const skills = [
  { title: 'Web', items: ['HTML/CSS', 'JavaScript', 'React', 'PHP', 'WordPress'] },
  { title: 'Creative', items: ['Photoshop', 'Video Editing', 'Photography'] },
  { title: 'Tech', items: ['Networking', 'Python (learning)'] },
]

const projects = [
  { name: 'EV Website', image: 'EV Website.jpg' },
  { name: 'Microsoft Clone', image: 'microsoft.jpg', github: 'https://github.com/Bagalekeshab/Microsoft' },
  { name: 'Movie Library (API)', image: 'movie.jpg', github: 'https://github.com/Bagalekeshab/Movielibrary-Open-Movie' },
  { name: 'Expenses Tracker', image: 'Expensestracker.jpg' },
]

export default function Sections() {
  return (
    <>
      <section id='skill' className='mx-auto max-w-5xl px-6 py-20'>
        <h2 className='text-center text-4xl font-bold'>Skills</h2>
        <div className='mt-10 grid gap-6 md:grid-cols-3'>
          {skills.map(({ title, items }) => (
            <div key={title} className='rounded-2xl border border-slate-500/30 p-6 shadow-lg'>
              <h3 className='text-xl font-semibold text-teal-500'>{title}</h3>
              <div className='mt-4 flex flex-wrap gap-2'>
                {items.map((item) => (
                  <span key={item} className='rounded-full bg-slate-500/15 px-3 py-1 text-sm'>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id='projects' className='mx-auto max-w-5xl px-6 pb-20'>
        <h2 className='text-center text-4xl font-bold'>Projects</h2>
        <div className='mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
          {projects.map(({ name, image, github }) => (
            <article key={name} className='overflow-hidden rounded-2xl bg-slate-900 text-white shadow-xl transition hover:-translate-y-2'>
              <img src={image} alt={name} className='h-40 w-full object-cover' />
              <div className='p-4 text-center'>
                <h3 className='font-semibold'>{name}</h3>
                {github && (
                  <a href={github} target='_blank' rel='noreferrer' className='mt-3 inline-block rounded-full bg-sky-400 px-4 py-1 text-sm font-medium text-slate-900 hover:bg-white'>
                    GitHub
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className='pb-20 text-center'>
        <h2 className='text-3xl font-bold'>Worked with</h2>
        <p className='mt-4 text-2xl font-medium text-teal-500'>Yatri</p>
      </section>
    </>
  )
}
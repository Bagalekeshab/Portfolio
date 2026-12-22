import React from 'react'
import Slider from './Slider'

const roles = ['AI & Digital Literacy', 'Web Development', 'Design & Photography']

export default function Container() {
  return (
    <>
      <section className='bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950 px-6 pt-32 pb-20 text-white'>
        <div className='mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2'>
          <div className='text-center md:text-left'>
            <p className='font-medium text-teal-300'>Namaste, I'm</p>
            <h1 className='mt-2 text-5xl font-extrabold md:text-6xl'>Keshab Bagale</h1>
            <p className='mt-4 text-2xl font-semibold text-sky-300'>AI Trainer & Web Developer</p>
            <p className='mt-5 text-lg leading-relaxed text-slate-300'>
              I help people and organisations use technology with confidence, through practical AI training and clean, useful websites.
            </p>
            <div className='mt-8 flex flex-wrap justify-center gap-3 md:justify-start'>
              <a href='#contact' className='rounded-full bg-gradient-to-r from-teal-400 to-sky-500 px-6 py-3 font-semibold text-slate-900 transition hover:scale-105'>
                Hire me
              </a>
              <a href='CV_Keshab_Bagale 1.pdf' download className='rounded-full border border-white/30 px-6 py-3 font-semibold transition hover:bg-white/10'>
                Download CV
              </a>
            </div>
          </div>
          <img src='bagale1.jpg' alt='Keshab Bagale' className='mx-auto w-full max-w-sm rounded-3xl shadow-2xl ring-1 ring-white/10' />
        </div>
      </section>

      <section id='about' className='mx-auto max-w-4xl px-6 py-20 text-center'>
        <h2 className='text-4xl font-bold'>About me</h2>
        <p className='mt-6 text-lg leading-relaxed'>
          I'm a BCA graduate From Pokhara University, Nepal. I've worked as an AI and Digital Literacy Specialist and an IT Officer, and I have fellowship experience in AI governance. I speak Nepali, English, Hindi and German.
        </p>
        <p className='mt-4 text-lg leading-relaxed'>
          Away from the keyboard, you'll find me behind a camera or on the basketball court.
        </p>
        <div className='mt-8 flex flex-wrap justify-center gap-3'>
          {roles.map((role) => (
            <span key={role} className='rounded-full border border-teal-500 px-4 py-2 text-sm font-medium'>{role}</span>
          ))}
        </div>
      </section>
      <Slider />

      
    </>
  )
}
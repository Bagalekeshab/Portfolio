import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const links = [
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skill' },
  { label: 'Blog', to: '/blog' },
  { label: 'AI Class', to: '/ai-class' },
]

function Navbar({ onChangeColor }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setMenuOpen(false)

  const toggleTheme = () => {
    setDark(!dark)
    onChangeColor?.()
  }

  const renderLink = ({ label, href, to }) => {
    const style = 'block rounded-full px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white'
    return to
      ? <Link key={label} to={to} onClick={close} className={style}>{label}</Link>
      : <a key={label} href={href} onClick={close} className={style}>{label}</a>
  }

  return (
    <header className={`fixed inset-x-0 z-50 px-4 transition-all duration-300 ${scrolled ? 'top-2' : 'top-4'}`}>
      <nav className={`mx-auto max-w-5xl rounded-3xl border border-white/10 backdrop-blur-xl transition-all duration-300 ${scrolled ? 'bg-slate-900/90 shadow-xl' : 'bg-slate-900/70'}`}>
        <div className='flex items-center justify-between px-4 py-2'>
          <Link to='/' onClick={() => { close(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
            className='bg-gradient-to-r from-teal-300 to-sky-400 bg-clip-text text-xl font-extrabold tracking-wide text-transparent'>
            KESHAB.
          </Link>

          <div className='hidden md:flex items-center gap-1'>
            {links.map(renderLink)}
          </div>

          <div className='flex items-center gap-2'>
            <button onClick={toggleTheme} aria-label='Toggle theme' className='flex rounded-full p-2 text-xl text-white hover:bg-white/10'>
              <ion-icon name={dark ? 'sunny-outline' : 'moon-outline'}></ion-icon>
            </button>
            <a href='/#contact' onClick={close} className='hidden sm:block rounded-full bg-gradient-to-r from-teal-400 to-sky-500 px-5 py-2 text-sm font-semibold text-slate-900 transition hover:scale-105'>
              Hire me
            </a>
            <button onClick={() => setMenuOpen(!menuOpen)} aria-label='Menu' aria-expanded={menuOpen} className='flex rounded-full p-2 text-2xl text-white md:hidden'>
              <ion-icon name={menuOpen ? 'close-outline' : 'menu-outline'}></ion-icon>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className='border-t border-white/10 p-3 md:hidden'>
            {links.map(renderLink)}
            {renderLink({ label: 'Contact', href: '/#contact' })}
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar
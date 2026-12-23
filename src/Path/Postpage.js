import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import posts from '../Post'

export default function PostPage() {
  const { slug } = useParams()
  const [copied, setCopied] = useState(false)
  const post = posts.find((p) => p.slug === slug)

  if (!post) return <p className='pt-32 text-center'>Post not found. <Link to='/blog'>Back to blog</Link></p>

  const url = encodeURIComponent(window.location.href)
  const text = encodeURIComponent(post.title)
  const shares = [
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${url}`],
    ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${url}`],
    ['X', `https://twitter.com/intent/tweet?url=${url}&text=${text}`],
    ['WhatsApp', `https://wa.me/?text=${text}%20${url}`],
  ]
  const button = 'rounded-full bg-slate-900 px-4 py-2 text-sm text-white hover:bg-teal-600'

  const copy = () => navigator.clipboard.writeText(window.location.href).then(() => setCopied(true))

  return (
    <article className='mx-auto max-w-3xl px-6 pt-32 pb-20'>
      <Link to='/blog' className='text-teal-500'>← All posts</Link>
      <h1 className='mt-4 text-4xl font-bold'>{post.title}</h1>
      <p className='mt-2 text-sm'>{post.category} · {post.date}</p>
      <img src={post.image} alt={post.title} className='mt-6 w-full rounded-2xl' />
      {post.body.map((para, i) => <p key={i} className='mt-5 text-lg leading-relaxed'>{para}</p>)}
      <div className='mt-10 flex flex-wrap gap-3'>
        {shares.map(([name, link]) => (
          <a key={name} href={link} target='_blank' rel='noreferrer' className={button}>{name}</a>
        ))}
        <button onClick={copy} className={button}>{copied ? 'Copied!' : 'Copy link'}</button>
      </div>
    </article>
  )
}
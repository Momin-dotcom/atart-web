'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Logo } from '@/components/logo'

type NavLink = {
  label: string
  href: string
}

const navLinks: NavLink[] = [
  { label: 'Work', href: '/works' },
  { label: 'Spaces', href: '/spaces' },
  { label: 'Story', href: '/story' },
  { label: 'Calendar', href: '/calendar' },
  { label: 'Contact', href: '/contact' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [tucked, setTucked] = useState(pathname === '/')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      setTucked(
        pathname === '/' && window.scrollY < window.innerHeight * 0.7,
      )
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname])

  return (
    <header
      className={`site-header${scrolled ? ' is-scrolled' : ''}${
        tucked ? ' is-tucked' : ''
      }`}
    >
      <div className="site-header__inner">
        <Link href="/" aria-label="AT Art Gallery, home">
          <Logo />
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={
                pathname === link.href ||
                (link.href === '/works' && pathname.startsWith('/works'))
                  ? 'page'
                  : undefined
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

import { useEffect, useState } from 'react'

const LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'Our Story', href: '#story' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit', href: '#visit' },
]

export default function Navbar({ count, onCartOpen }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <a className="brand" href="#top">
        <span className="brand__mark outline-glow">🍰</span>
        <span className="brand__text">
          Rosé <em>&amp;</em> Cocoa
        </span>
      </a>

      <nav className={`nav__links ${open ? 'is-open' : ''}`}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </nav>

      <div className="nav__actions">
        <button
          className="icon-btn nav__burger"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className="burger" />
        </button>
        <button className="cart-btn outline-glow" onClick={onCartOpen} aria-label={`Bag, ${count} items`}>
          <span>Bag</span>
          <span className="cart-btn__count">{count}</span>
        </button>
      </div>
    </header>
  )
}

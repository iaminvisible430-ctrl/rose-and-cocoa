import { useCallback, useEffect, useMemo, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Products from './components/Products.jsx'
import About from './components/About.jsx'
import Testimonials from './components/Testimonials.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import Lightbox from './components/Lightbox.jsx'
import Toast from './components/Toast.jsx'
import useReveal from './hooks/useReveal.js'

const CART_KEY = 'rose-cocoa-cart'

export default function App() {
  useReveal()

  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem(CART_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })
  const [cartOpen, setCartOpen] = useState(false)
  const [lightbox, setLightbox] = useState(null)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart))
    } catch {
      /* storage blocked — ignore */
    }
  }, [cart])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(t)
  }, [toast])

  useEffect(() => {
    document.body.style.overflow = cartOpen || lightbox ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [cartOpen, lightbox])

  const notify = useCallback((message) => setToast({ id: Date.now(), message }), [])

  const addToCart = useCallback(
    (product) => {
      setCart((prev) => {
        const found = prev.find((i) => i.id === product.id)
        if (found) {
          return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        }
        return [
          ...prev,
          { id: product.id, name: product.name, price: product.price, image: product.image, qty: 1 },
        ]
      })
      notify(`${product.name} added to your bag`)
    },
    [notify]
  )

  const changeQty = useCallback((id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    )
  }, [])

  const removeItem = useCallback((id) => setCart((prev) => prev.filter((i) => i.id !== id)), [])
  const clearCart = useCallback(() => setCart([]), [])

  const count = useMemo(() => cart.reduce((n, i) => n + i.qty, 0), [cart])
  const total = useMemo(() => cart.reduce((n, i) => n + i.qty * i.price, 0), [cart])

  return (
    <>
      <div className="orbs" aria-hidden="true">
        <span className="orb orb--1" />
        <span className="orb orb--2" />
        <span className="orb orb--3" />
      </div>

      <Navbar count={count} onCartOpen={() => setCartOpen(true)} />

      <main>
        <Hero />
        <Marquee />
        <Products onAdd={addToCart} onPreview={setLightbox} />
        <About />
        <Testimonials />
        <Contact onNotify={notify} />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        items={cart}
        total={total}
        onClose={() => setCartOpen(false)}
        onChangeQty={changeQty}
        onRemove={removeItem}
        onClear={clearCart}
        onNotify={notify}
      />
      <Lightbox product={lightbox} onClose={() => setLightbox(null)} onAdd={addToCart} />
      <Toast toast={toast} />
    </>
  )
}

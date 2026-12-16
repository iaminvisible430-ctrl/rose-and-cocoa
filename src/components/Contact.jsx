import { useState } from 'react'

export default function Contact({ onNotify }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})

  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    if (form.name.trim().length < 2) errs.name = 'Tell us your name'
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errs.email = 'Enter a valid email'
    if (form.message.trim().length < 10) errs.message = 'A little more detail, please'

    setErrors(errs)
    if (Object.keys(errs).length) return

    onNotify('Message sent — we reply within a day 💌')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section className="section contact" id="visit">
      <div className="contact__panel glow-frame reveal">
        <div className="contact__info">
          <span className="eyebrow">Visit &amp; order</span>
          <h2 className="section__title">
            Come for the <span className="text-glow">cake</span>.
          </h2>
          <p className="contact__lead">
            Walk-ins welcome, custom orders need 48 hours. We answer the phone faster than we
            answer email.
          </p>

          <ul className="contact__list">
            <li>
              <span>📍</span> 14 Rosewood Lane, Portland
            </li>
            <li>
              <span>🕗</span> Tue–Sun, 8:00 – 19:00
            </li>
            <li>
              <span>📞</span> (503) 555-0142
            </li>
            <li>
              <span>✉️</span> hello@roseandcocoa.shop
            </li>
          </ul>
        </div>

        <form className="contact__form" onSubmit={submit} noValidate>
          <label className="field">
            <span>Name</span>
            <input
              type="text"
              value={form.name}
              onChange={update('name')}
              placeholder="Your name"
              className={errors.name ? 'has-error' : ''}
            />
            {errors.name && <em className="field__error">{errors.name}</em>}
          </label>

          <label className="field">
            <span>Email</span>
            <input
              type="email"
              value={form.email}
              onChange={update('email')}
              placeholder="you@example.com"
              className={errors.email ? 'has-error' : ''}
            />
            {errors.email && <em className="field__error">{errors.email}</em>}
          </label>

          <label className="field">
            <span>What are you dreaming of?</span>
            <textarea
              rows={4}
              value={form.message}
              onChange={update('message')}
              placeholder="A birthday cake for 12, chocolate-heavy, pink frosting…"
              className={errors.message ? 'has-error' : ''}
            />
            {errors.message && <em className="field__error">{errors.message}</em>}
          </label>

          <button className="btn btn--primary btn--full" type="submit">
            Send message
          </button>
        </form>
      </div>
    </section>
  )
}

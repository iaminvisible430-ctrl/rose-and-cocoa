import { useMemo, useState } from 'react'
import { CATEGORIES, PRODUCTS } from '../data/cakes.js'
import SmartImage from './SmartImage.jsx'

export default function Products({ onAdd, onPreview }) {
  const [active, setActive] = useState('All')

  const list = useMemo(
    () => (active === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === active)),
    [active]
  )

  return (
    <section className="section" id="menu">
      <div className="section__head reveal">
        <div>
          <span className="eyebrow">The counter</span>
          <h2 className="section__title">
            Today&apos;s <span className="shimmer-text">bakes</span>
          </h2>
        </div>
        <p className="section__sub">
          Filter through the case. Everything is baked the morning you order it — nothing sits
          overnight.
        </p>
      </div>

      <div className="filters" role="tablist" aria-label="Product categories">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={active === c}
            className={`chip ${active === c ? 'chip--active' : ''}`}
            onClick={() => setActive(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid">
        {list.map((p, i) => (
          <article className="card" key={p.id} style={{ animationDelay: `${i * 70}ms` }}>
            <button
              className="card__media"
              onClick={() => onPreview(p)}
              aria-label={`Preview ${p.name}`}
            >
              <SmartImage src={p.image} alt={p.name} className="card__img" />
              {p.tag && <span className="card__tag">{p.tag}</span>}
              <span className="card__peek">Quick look</span>
            </button>

            <div className="card__body">
              <div className="card__row">
                <h3 className="card__name">{p.name}</h3>
                <span className="card__price">${p.price}</span>
              </div>
              <p className="card__blurb">{p.blurb}</p>
              <button className="btn btn--sm btn--primary" onClick={() => onAdd(p)}>
                Add to bag
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

import SmartImage from './SmartImage.jsx'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__copy">
        <span className="eyebrow">Handmade daily · Est. 2014</span>
        <h1 className="hero__title">
          <span className="shimmer-text">Sweetness</span>
          <br />
          baked to <span className="text-glow">glow</span>.
        </h1>
        <p className="hero__lead">
          Small-batch cakes, glossy chocolates and slow mornings. Every order is hand-finished in
          our pink-and-brown atelier, then boxed while still warm.
        </p>

        <div className="hero__cta">
          <a className="btn btn--primary" href="#menu">
            Explore the menu
          </a>
          <a className="btn btn--ghost outline-glow" href="#visit">
            Visit the shop
          </a>
        </div>

        <dl className="hero__stats">
          <div>
            <dt>12k+</dt>
            <dd>cakes sliced</dd>
          </div>
          <div>
            <dt>4.9★</dt>
            <dd>from 2,300 reviews</dd>
          </div>
          <div>
            <dt>48h</dt>
            <dd>freshness promise</dd>
          </div>
        </dl>
      </div>

      <div className="hero__art">
        <div className="hero__ring" aria-hidden="true" />
        <SmartImage
          className="hero__img"
          src="https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=1000&q=80"
          alt="Pink frosted layer cake with fresh berries"
        />
        <span className="hero__chip hero__chip--1">Raspberry Rosé</span>
        <span className="hero__chip hero__chip--2">70% Dark Ganache</span>
      </div>
    </section>
  )
}

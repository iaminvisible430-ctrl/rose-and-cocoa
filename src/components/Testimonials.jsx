import { TESTIMONIALS } from '../data/testimonials.js'

export default function Testimonials() {
  return (
    <section className="section" id="reviews">
      <div className="section__head reveal">
        <div>
          <span className="eyebrow">Kind words</span>
          <h2 className="section__title">
            From the <span className="shimmer-text">counter</span>
          </h2>
        </div>
        <p className="section__sub">Reviews collected from customers who keep coming back.</p>
      </div>

      <div className="reviews">
        {TESTIMONIALS.map((t, i) => (
          <blockquote className="review reveal" key={t.id} style={{ transitionDelay: `${i * 90}ms` }}>
            <div className="review__stars" aria-label={`${t.rating} out of 5`}>
              {'★'.repeat(t.rating)}
            </div>
            <p className="review__quote">“{t.quote}”</p>
            <footer className="review__foot">
              <span className="review__avatar">{t.name.charAt(0)}</span>
              <div>
                <p className="review__name">{t.name}</p>
                <p className="review__role">{t.role}</p>
              </div>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  )
}

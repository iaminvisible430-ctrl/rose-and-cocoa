import SmartImage from './SmartImage.jsx'

const FEATURES = [
  { icon: '🍓', title: 'Market fruit', text: 'Berries picked within 24 hours of delivery.' },
  { icon: '🍫', title: 'Single-origin cacao', text: 'Ecuadorian and Ghanaian beans, roasted in-house.' },
  { icon: '🧁', title: 'Small batch', text: 'Never more than 40 cakes a day — that is the point.' },
]

export default function About() {
  return (
    <section className="section story" id="story">
      <div className="story__media reveal">
        <div className="story__frame glow-frame">
          <SmartImage
            className="story__img"
            src="https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=900&q=80"
            alt="Baker finishing a chocolate cake in a pink kitchen"
          />
        </div>
      </div>

      <div className="story__copy reveal">
        <span className="eyebrow">Our story</span>
        <h2 className="section__title">
          A pink kitchen, a <span className="text-glow">brown</span> obsession.
        </h2>
        <p className="story__lead">
          We started with one oven, one mixing bowl and a stubborn belief that chocolate deserves
          more ceremony. Ten years later the kitchen is bigger, but the rule has not changed: if
          it is not good enough to give to a friend, it does not leave the counter.
        </p>

        <ul className="features">
          {FEATURES.map((f) => (
            <li className="feature" key={f.title}>
              <span className="feature__icon">{f.icon}</span>
              <div>
                <p className="feature__title">{f.title}</p>
                <p className="feature__text">{f.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

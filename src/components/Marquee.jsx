const ITEMS = [
  'Hand-whipped buttercream',
  'Single-origin cacao',
  'Baked this morning',
  'Pink & brown since 2014',
  'No shortcuts, no preservatives',
  'Boxed warm',
]

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <div className="marquee__group" key={copy}>
            {ITEMS.map((item) => (
              <span className="marquee__item" key={item}>
                <span className="marquee__dot" />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div>
          <a className="brand" href="#top">
            <span className="brand__mark">🍰</span>
            <span className="brand__text">
              Rosé <em>&amp;</em> Cocoa
            </span>
          </a>
          <p className="footer__blurb">
            Artisan cakes and single-origin chocolates. Hand-finished daily in Portland.
          </p>
        </div>

        <nav className="footer__cols" aria-label="Footer">
          <div>
            <p className="footer__heading">Explore</p>
            <a href="#menu">Menu</a>
            <a href="#story">Our Story</a>
            <a href="#reviews">Reviews</a>
          </div>
          <div>
            <p className="footer__heading">Visit</p>
            <a href="#visit">Find us</a>
            <a href="#visit">Custom orders</a>
            <a href="#visit">Catering</a>
          </div>
          <div>
            <p className="footer__heading">Follow</p>
            <a href="#top">Instagram</a>
            <a href="#top">Pinterest</a>
            <a href="#top">Newsletter</a>
          </div>
        </nav>
      </div>

      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} Rosé &amp; Cocoa. Baked with butter.</span>
        <span>Made for the sweet-toothed.</span>
      </div>
    </footer>
  )
}

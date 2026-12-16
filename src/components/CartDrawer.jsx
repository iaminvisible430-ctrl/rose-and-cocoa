import SmartImage from './SmartImage.jsx'

export default function CartDrawer({
  open,
  items,
  total,
  onClose,
  onChangeQty,
  onRemove,
  onClear,
  onNotify,
}) {
  const checkout = () => {
    if (!items.length) {
      onNotify('Your bag is empty — add a treat first')
      return
    }
    onNotify('Order request sent! We will call you to confirm 🍰')
    onClear()
    onClose()
  }

  return (
    <>
      <div className={`scrim ${open ? 'is-open' : ''}`} onClick={onClose} aria-hidden="true" />

      <aside
        className={`drawer ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        aria-label="Shopping bag"
      >
        <header className="drawer__head">
          <h3>Your bag</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close bag">
            ✕
          </button>
        </header>

        <div className="drawer__body">
          {items.length === 0 ? (
            <p className="drawer__empty">
              Nothing here yet. The Midnight Chocolate Torte is quietly judging you.
            </p>
          ) : (
            <ul className="cart-list">
              {items.map((i) => (
                <li className="cart-item" key={i.id}>
                  <SmartImage src={i.image} alt={i.name} className="cart-item__img" />
                  <div className="cart-item__info">
                    <p className="cart-item__name">{i.name}</p>
                    <p className="cart-item__price">${i.price.toFixed(2)}</p>
                    <div className="qty">
                      <button onClick={() => onChangeQty(i.id, -1)} aria-label="Decrease quantity">
                        −
                      </button>
                      <span>{i.qty}</span>
                      <button onClick={() => onChangeQty(i.id, 1)} aria-label="Increase quantity">
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    className="cart-item__remove"
                    onClick={() => onRemove(i.id)}
                    aria-label={`Remove ${i.name}`}
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <footer className="drawer__foot">
          <div className="drawer__total">
            <span>Total</span>
            <strong>${total.toFixed(2)}</strong>
          </div>
          <button className="btn btn--primary btn--full" onClick={checkout}>
            Request order
          </button>
          <p className="drawer__note">No online payment — we confirm every order by phone.</p>
        </footer>
      </aside>
    </>
  )
}

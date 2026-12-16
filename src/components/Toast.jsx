export default function Toast({ toast }) {
  return (
    <div className={`toast ${toast ? 'is-open' : ''}`} role="status" aria-live="polite">
      <span className="toast__dot" />
      {toast?.message}
    </div>
  )
}

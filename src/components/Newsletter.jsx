import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  return (
    <div className="newsletter">
      <h4>Få veckans bakverk i inkorgen</h4>
      {done ? (
        <p>Tack! Vi hör av oss snart.</p>
      ) : (
        <div className="newsletter-form">
          <label htmlFor="newsletter-email" className="visually-hidden">
            E-postadress
          </label>
          <input
            id="newsletter-email"
            type="email"
            placeholder="Din e-postadress"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => email && setDone(true)}
          >
            Prenumerera
          </button>
        </div>
      )}
    </div>
  )
}

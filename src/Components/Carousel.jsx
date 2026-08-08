import React from 'react'
import { Link } from 'react-router-dom'

function Carousel() {
  return (
    <section className="hero">

      <div className="hero-content">

        <span className="hero-label">
          WELCOME TO EZY CART
        </span>

        <h1>
          Shop More.
          <br />
          Save More.
        </h1>

        <p>
          Discover quality products, great deals and
          everything you need in one place.
        </p>

        <Link
          to="/products"
          className="hero-button"
        >
          Shop Now
        </Link>

      </div>

      <div className="hero-image">
        🛒
      </div>

    </section>
  )
}

export default Carousel
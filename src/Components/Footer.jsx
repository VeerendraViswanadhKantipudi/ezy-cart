import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">

          <h2>
            Ezy Cart
          </h2>

          <p>
            Shop more. Save more.
          </p>

        </div>


        <div>

          <h3>
            Quick Links
          </h3>

          <Link to="/">
            Home
          </Link>

          <Link to="/products">
            Products
          </Link>

          <Link to="/cart">
            Cart
          </Link>

        </div>


        <div>

          <h3>
            Support
          </h3>

          <p>
            Contact
          </p>

          <p>
            FAQ
          </p>

          <p>
            Help Center
          </p>

        </div>

      </div>


      <div className="footer-bottom">

        © 2026 Ezy Cart. All rights reserved.

      </div>

    </footer>
  )
}

export default Footer
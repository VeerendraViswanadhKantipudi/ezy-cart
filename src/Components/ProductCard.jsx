import React from 'react'
import { Link } from 'react-router-dom'

function ProductCard({ product }) {
  return (
    <div className="product-card">

      <div className="product-image-container">

        <img
          src={product.thumbnail || product.images?.[0]}
          alt={product.title}
          className="product-image"
        />

      </div>

      <div className="product-content">

        <span className="product-category">
          {product.category}
        </span>

        <h3>
          {product.title}
        </h3>

        <div className="product-rating">
          ⭐ {product.rating}
        </div>

        <div className="product-bottom">

          <strong>
            ${product.price}
          </strong>

          <Link
            to={`/products/${product.id}`}
            className="view-button"
          >
            View
          </Link>

        </div>

      </div>

    </div>
  )
}

export default ProductCard
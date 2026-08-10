import React from 'react'
import { Link } from 'react-router-dom'

function ProductCard({ product, addToCart }) {

  function handleAddToCart() {

    const userinfo =
      localStorage.getItem('userinfo')

    /*
      User must login before
      adding a product to cart
    */

    if (!userinfo) {

      alert(
        'Please login to add products to your cart.'
      )

      return
    }

    /*
      Send the product back to
      the parent component through
      the addToCart prop
    */

    addToCart(product)

    alert(
      `${product.title} added to cart`
    )
  }


  return (

    <div className="product-card">


      {/* PRODUCT IMAGE */}

      <div className="product-image-container">

        <img
          src={
            product.thumbnail ||
            product.images?.[0]
          }
          alt={product.title}
          className="product-image"
        />

      </div>


      {/* PRODUCT INFORMATION */}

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


          <div className="product-actions">


            {/* VIEW */}

            <Link
              to={`/products/${product.id}`}
              className="view-button"
            >
              View
            </Link>


            {/* ADD TO CART */}

            <button
              className="card-cart-button"
              onClick={handleAddToCart}
            >
              Add
            </button>


          </div>

        </div>

      </div>

    </div>

  )
}


export default ProductCard
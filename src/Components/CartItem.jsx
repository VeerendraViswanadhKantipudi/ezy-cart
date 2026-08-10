import React from 'react'

function CartItem({
  product,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
}) {

  return (

    <div className="cart-item">

      {/* Product Image */}

      <div className="cart-item-image">

        <img
          src={
            product.thumbnail ||
            product.images?.[0]
          }
          alt={product.title}
        />

      </div>


      {/* Product Information */}

      <div className="cart-item-info">

        <span className="product-category">
          {product.category}
        </span>

        <h3>
          {product.title}
        </h3>

        <p>
          ${product.price} each
        </p>

      </div>


      {/* Quantity */}

      <div className="cart-quantity">

        <button
          onClick={() =>
            decreaseQuantity(product.id)
          }
        >
          −
        </button>


        <span>
          {product.quantity}
        </span>


        <button
          onClick={() =>
            increaseQuantity(product.id)
          }
        >
          +
        </button>

      </div>


      {/* Total */}

      <div className="cart-item-total">

        <strong>
          $
          {(
            product.price *
            product.quantity
          ).toFixed(2)}
        </strong>

      </div>


      {/* Remove */}

      <button
        className="remove-cart-button"
        onClick={() =>
          removeFromCart(product.id)
        }
      >
        Remove
      </button>

    </div>

  )
}

export default CartItem
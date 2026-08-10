import React from 'react'

import CartItem from './Components/CartItem'

function Cart({
  cartItems,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
}) {

  /*
    Calculate total quantity
  */

  const totalItems = cartItems.reduce(
    (total, item) =>
      total + item.quantity,
    0
  )


  /*
    Calculate total price
  */

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total +
      item.price * item.quantity,
    0
  )


  return (

    <main className="cart-page">

      <div className="cart-container">


        {/* =========================
            HEADER
        ========================== */}

        <div className="cart-header">

          <h1>
            Shopping Cart
          </h1>

          <p>
            {totalItems} item
            {totalItems !== 1 ? 's' : ''}
            in your cart
          </p>

        </div>


        {/* =========================
            EMPTY CART
        ========================== */}

        {cartItems.length === 0 ? (

          <div className="empty-cart">

            <div className="cart-icon">
              🛒
            </div>

            <h2>
              Your cart is empty
            </h2>

            <p>
              Add some products to get started.
            </p>

          </div>

        ) : (

          <>


            {/* =========================
                CART ITEMS
            ========================== */}

            <div className="cart-items">

              {cartItems.map((product) => (

                <CartItem
                  key={product.id}
                  product={product}
                  increaseQuantity={increaseQuantity}
                  decreaseQuantity={decreaseQuantity}
                  removeFromCart={removeFromCart}
                />

              ))}

            </div>


            {/* =========================
                CART SUMMARY
            ========================== */}

            <div className="cart-summary">

              <div>

                <span>
                  Total Items
                </span>

                <strong>
                  {totalItems}
                </strong>

              </div>


              <div>

                <span>
                  Total Price
                </span>

                <strong>
                  ${totalPrice.toFixed(2)}
                </strong>

              </div>


              <button className="checkout-button">

                Proceed to Checkout

              </button>

            </div>

          </>

        )}

      </div>

    </main>

  )
}

export default Cart
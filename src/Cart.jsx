import React from 'react'

function Cart() {

  return (

    <main className="cart-page">

      <div className="cart-container">


        <div className="cart-header">

          <h1>
            Shopping Cart
          </h1>

          <p>
            Review the items you've selected.
          </p>

        </div>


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

      </div>

    </main>

  )
}

export default Cart
import React, { useEffect, useState } from 'react'

import {
  Routes,
  Route
} from 'react-router-dom'

import './App.css'

import Navbar from './Components/Navbar'
import Home from './Home'
import Products from './Products'
import SingleProduct from './SingleProduct'
import Cart from './Cart'
import Login from './Login'
import ProtectedRoute from './ProtectedRoute'


function App() {

  /*
    Load cart from localStorage
    when the application starts.
  */

  const [cartItems, setCartItems] = useState(() => {

    const savedCart =
      localStorage.getItem('cartItems')

    if (savedCart) {
      return JSON.parse(savedCart)
    }

    return []

  })


  /*
    Save cart to localStorage
    whenever cartItems changes.
  */

  useEffect(() => {

    localStorage.setItem(
      'cartItems',
      JSON.stringify(cartItems)
    )

  }, [cartItems])


  /*
    Add product to cart
  */

  const addToCart = (product) => {

    setCartItems((previousItems) => {

      const existingProduct =
        previousItems.find(
          (item) => item.id === product.id
        )


      /*
        If product already exists,
        increase its quantity.
      */

      if (existingProduct) {

        return previousItems.map((item) => {

          if (item.id === product.id) {

            return {
              ...item,
              quantity: item.quantity + 1
            }

          }

          return item

        })

      }


      /*
        If product doesn't exist,
        add it with quantity 1.
      */

      return [
        ...previousItems,
        {
          ...product,
          quantity: 1
        }
      ]

    })

  }


  /*
    Increase product quantity
  */

  const increaseQuantity = (productId) => {

    setCartItems((previousItems) => {

      return previousItems.map((item) => {

        if (item.id === productId) {

          return {
            ...item,
            quantity: item.quantity + 1
          }

        }

        return item

      })

    })

  }


  /*
    Decrease product quantity
  */

  const decreaseQuantity = (productId) => {

    setCartItems((previousItems) => {

      return previousItems
        .map((item) => {

          if (item.id === productId) {

            return {
              ...item,
              quantity: item.quantity - 1
            }

          }

          return item

        })
        .filter(
          (item) => item.quantity > 0
        )

    })

  }


  /*
    Remove product completely
  */

  const removeFromCart = (productId) => {

    setCartItems((previousItems) => {

      return previousItems.filter(
        (item) => item.id !== productId
      )

    })

  }


  /*
    Calculate total number of products
    in the cart.

    Example:

    Product A × 3
    Product B × 2

    Total = 5
  */

  const cartCount = cartItems.reduce(
    (total, item) =>
      total + item.quantity,
    0
  )


  return (

    <>

      {/*

        Pass cartItems and cartCount
        to Navbar using props.

      */}

      <Navbar
        cartItems={cartItems}
        cartCount={cartCount}
      />


      <Routes>


        {/* =========================
            HOME
        ========================== */}

        <Route
          path="/"
          element={<Home />}
        />


        {/* =========================
            PRODUCTS
        ========================== */}

        <Route
          path="/products"
          element={
            <Products
              addToCart={addToCart}
            />
          }
        />


        {/* =========================
            SINGLE PRODUCT
        ========================== */}

        <Route
          path="/products/:id"
          element={
            <SingleProduct
              addToCart={addToCart}
            />
          }
        />


        {/* =========================
            LOGIN
        ========================== */}

        <Route
          path="/login"
          element={<Login />}
        />


        {/* =========================
            PROTECTED CART
        ========================== */}

        <Route
          path="/cart"
          element={

            <ProtectedRoute>

              <Cart
                cartItems={cartItems}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
                removeFromCart={removeFromCart}
              />

            </ProtectedRoute>

          }
        />


      </Routes>

    </>

  )

}


export default App
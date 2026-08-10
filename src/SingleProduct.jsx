import React, {
  useEffect,
  useState
} from 'react'

import {
  useParams,
  Link,
  useNavigate
} from 'react-router-dom'

import axios from 'axios'


function SingleProduct({ addToCart }) {

  const { id } = useParams()

  const navigate = useNavigate()


  const [product, setProduct] =
    useState(null)

  const [loading, setLoading] =
    useState(true)

  const [error, setError] =
    useState('')


  /*
    Fetch single product
  */

  async function fetchProduct() {

    try {

      setLoading(true)

      setError('')


      const res = await axios.get(
        `https://dummyjson.com/products/${id}`
      )


      setProduct(res.data)

    } catch (error) {

      console.log(
        'Error fetching product:',
        error
      )

      setError(
        'Unable to load this product.'
      )

    } finally {

      setLoading(false)

    }

  }


  useEffect(() => {

    fetchProduct()

  }, [id])


  /*
    Add product to cart
  */

  function handleAddToCart() {

    /*
      Check whether user is logged in
    */

    const userinfo =
      localStorage.getItem('userinfo')


    if (!userinfo) {

      alert(
        'Please login to add products to your cart.'
      )

      navigate('/login')

      return

    }


    /*
      Send product to parent App.jsx

      This is the props flow:

      SingleProduct
          ↓
      addToCart(product)
          ↓
      App.jsx
          ↓
      cartItems
    */

    addToCart(product)


    alert(
      `${product.title} added to cart`
    )

  }


  /*
    Loading
  */

  if (loading) {

    return (

      <div className="loading">

        Loading product...

      </div>

    )

  }


  /*
    Error
  */

  if (error || !product) {

    return (

      <div className="error-state">

        <h2>
          Product not found
        </h2>

        <p>
          {error ||
            'The requested product does not exist.'}
        </p>


        <Link
          to="/products"
          className="view-button"
        >
          ← Back to Products
        </Link>

      </div>

    )

  }


  return (

    <main className="single-product-page">

      <div className="single-product-container">


        {/* =========================
            BACK TO PRODUCTS
        ========================== */}

        <Link
          to="/products"
          className="back-link"
        >
          ← Back to Products
        </Link>


        <div className="single-product">


          {/* =========================
              PRODUCT IMAGE
          ========================== */}

          <div className="single-product-image">

            <img
              src={
                product.thumbnail ||
                product.images?.[0]
              }
              alt={product.title}
            />

          </div>


          {/* =========================
              PRODUCT INFORMATION
          ========================== */}

          <div className="single-product-info">


            <span className="product-category">

              {product.category}

            </span>


            <h1>

              {product.title}

            </h1>


            <div className="single-rating">

              ⭐ {product.rating}

            </div>


            <h2>

              ${product.price}

            </h2>


            <p>

              {product.description}

            </p>


            <p className="stock">

              {product.stock > 0
                ? `${product.stock} items available`
                : 'Out of Stock'}

            </p>


            {/* =========================
                ADD TO CART
            ========================== */}

            <button
              className="add-cart-button"
              disabled={product.stock <= 0}
              onClick={handleAddToCart}
            >

              Add to Cart

            </button>


          </div>

        </div>

      </div>

    </main>

  )

}


export default SingleProduct  
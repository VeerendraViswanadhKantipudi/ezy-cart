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


function SingleProduct() {

  const { id } = useParams()

  const navigate = useNavigate()


  const [product, setProduct] =
    useState(null)


  const [loading, setLoading] =
    useState(true)


  const [error, setError] =
    useState('')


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
        'Product could not be loaded.'
      )

    } finally {

      setLoading(false)

    }

  }


  useEffect(() => {

    fetchProduct()

  }, [id])


  /*
    Add to Cart
  */

  function handleAddToCart() {

    const userinfo =
      localStorage.getItem('userinfo')


    /*
      User is NOT logged in
    */

    if (!userinfo) {

      alert(
        'Please login to add products to your cart.'
      )


      navigate('/login')


      return

    }


    /*
      User is logged in

      Actual cart functionality
      will be added next.
    */

    alert(
      'Product can now be added to cart.'
    )

  }


  if (loading) {

    return (

      <div className="loading">

        Loading product...

      </div>

    )

  }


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


        {/* BACK */}

        <Link
          to="/products"
          className="back-link"
        >
          ← Back to Products
        </Link>


        <div className="single-product">


          {/* PRODUCT IMAGE */}

          <div className="single-product-image">

            <img
              src={
                product.thumbnail ||
                product.images?.[0]
              }
              alt={product.title}
            />

          </div>


          {/* PRODUCT INFORMATION */}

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
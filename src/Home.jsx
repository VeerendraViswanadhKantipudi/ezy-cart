import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

import Carousel from './Components/Carousel'
import ProductCard from './Components/ProductCard'
import Footer from './Components/Footer'

function Home() {

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)


  async function fetchProducts() {

    try {

      const res = await axios.get(
        'https://dummyjson.com/products'
      )

      setProducts(
        res.data.products.slice(0, 4)
      )

    } catch (error) {

      console.log(
        'Error fetching products:',
        error
      )

    } finally {

      setLoading(false)

    }
  }


  useEffect(() => {

    fetchProducts()

  }, [])


  return (

    <div className="home-page">

      <Carousel />


      <section className="home-products">

        <div className="section-heading">

          <div>

            <span className="page-label">
              SHOP OUR COLLECTION
            </span>

            <h2>
              Featured Products
            </h2>

            <p>
              Discover some of our popular products.
            </p>

          </div>


          <Link
            to="/products"
            className="see-all-button"
          >
            View All Products →
          </Link>

        </div>


        {loading ? (

          <div className="loading">
            Loading products...
          </div>

        ) : (

          <div className="product-grid">

            {products.map((product) => (

              <ProductCard
                key={product.id}
                product={product}
              />

            ))}

          </div>

        )}

      </section>


      <Footer />

    </div>
  )
}

export default Home
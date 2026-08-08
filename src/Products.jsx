import React, {
  useEffect,
  useState
} from 'react'

import axios from 'axios'

import ProductCard from './Components/ProductCard'


function Products() {

  const [products, setProducts] = useState([])

  const [search, setSearch] = useState('')

  const [loading, setLoading] = useState(true)

  const [error, setError] = useState('')


  async function fetchProducts() {

    try {

      setLoading(true)

      setError('')


      const res = await axios.get(
        'https://dummyjson.com/products'
      )


      setProducts(
        res.data.products
      )

    } catch (error) {

      console.log(
        'Error fetching products:',
        error
      )

      setError(
        'Unable to load products. Please try again.'
      )

    } finally {

      setLoading(false)

    }
  }


  useEffect(() => {

    fetchProducts()

  }, [])


  const filteredProducts =
    products.filter((product) => {

      return product.title
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )

    })


  return (

    <main className="products-page">

      <div className="products-container">


        <div className="products-header">

          <div>

            <span className="page-label">
              EZYCART STORE
            </span>

            <h1>
              All Products
            </h1>

            <p>
              Find products you'll love
              at great prices.
            </p>

          </div>


          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="search-input"
          />

        </div>


        {loading && (

          <div className="loading">
            Loading products...
          </div>

        )}


        {!loading && error && (

          <div className="error-state">

            <h2>
              Something went wrong
            </h2>

            <p>
              {error}
            </p>

            <button
              onClick={fetchProducts}
              className="retry-button"
            >
              Try Again
            </button>

          </div>

        )}


        {!loading && !error && (

          <>

            <div className="products-count">

              Showing {filteredProducts.length} products

            </div>


            {filteredProducts.length === 0 ? (

              <div className="empty-state">

                <h2>
                  No products found
                </h2>

                <p>
                  Try a different search.
                </p>

              </div>

            ) : (

              <div className="product-grid">

                {filteredProducts.map(
                  (product) => (

                    <ProductCard
                      key={product.id}
                      product={product}
                    />

                  )
                )}

              </div>

            )}

          </>

        )}

      </div>

    </main>
  )
}

export default Products
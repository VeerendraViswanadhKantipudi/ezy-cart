import React, {
  useEffect,
  useState
} from 'react'

import axios from 'axios'

import ProductCard from './Components/ProductCard'


function Products({ addToCart }) {

  const [products, setProducts] = useState([])

  const [search, setSearch] = useState('')

  const [loading, setLoading] = useState(true)

  const [error, setError] = useState('')


  /*
    Fetch products from DummyJSON
  */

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


  /*
    Search products
  */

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


        {/* =========================
            HEADER
        ========================== */}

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


          {/* SEARCH */}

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


        {/* =========================
            LOADING
        ========================== */}

        {loading && (

          <div className="loading">

            Loading products...

          </div>

        )}


        {/* =========================
            ERROR
        ========================== */}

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


        {/* =========================
            PRODUCTS
        ========================== */}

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
                      addToCart={addToCart}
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
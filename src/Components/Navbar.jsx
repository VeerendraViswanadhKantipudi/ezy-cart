import React, {
  useEffect,
  useState
} from 'react'

import {
  Link,
  useNavigate
} from 'react-router-dom'


function Navbar({ cartCount }) {

  const [isOpen, setIsOpen] =
    useState(false)


  const [isLoggedIn, setIsLoggedIn] =
    useState(
      !!localStorage.getItem('userinfo')
    )


  const navigate = useNavigate()


  /*
    Listen for login/logout changes.
  */

  useEffect(() => {

    const checkLoginStatus = () => {

      setIsLoggedIn(
        !!localStorage.getItem('userinfo')
      )

    }


    window.addEventListener(
      'authChanged',
      checkLoginStatus
    )


    return () => {

      window.removeEventListener(
        'authChanged',
        checkLoginStatus
      )

    }

  }, [])


  /*
    Mobile menu
  */

  const toggleMenu = () => {

    setIsOpen(!isOpen)

  }


  const closeMenu = () => {

    setIsOpen(false)

  }


  /*
    Logout
  */

  const handleLogout = () => {

    localStorage.removeItem(
      'userinfo'
    )


    setIsLoggedIn(false)


    window.dispatchEvent(
      new Event('authChanged')
    )


    closeMenu()


    navigate('/login')

  }


  return (

    <>

      <style>
        {`

          * {
            margin: 0;
            box-sizing: border-box;
          }


          #navbar {

            background-color: #ffffff;

            display: flex;

            justify-content:
              space-between;

            align-items: center;

            padding: 8px 20px;

            position: sticky;

            top: 0;

            z-index: 1000;

            border-bottom:
              1px solid #e2e8f0;

          }


          /* =========================
             LOGO
          ========================== */

          .nav-logo {

            display: flex;

            align-items: center;

            text-decoration: none;

            width: 120px;

            height: 55px;

            overflow: hidden;

          }


          .nav-logo img {

            width: 100%;

            height: 100%;

            object-fit: contain;

          }


          /* =========================
             NAVIGATION
          ========================== */

          .nav-links-container {

            display: flex;

            gap: 25px;

            align-items: center;

          }


          .connection {

            color: #334155;

            text-decoration: none;

            font-size: 1rem;

            font-weight: 600;

            transition:
              color 0.2s ease;

          }


          .connection:hover {

            color: #2563eb;

          }


          /* =========================
             CART
          ========================== */

          .cart-link {

            display: flex;

            align-items: center;

            gap: 5px;

            color: #334155;

            text-decoration: none;

            font-size: 1rem;

            font-weight: 600;

            transition:
              color 0.2s ease;

          }


          .cart-link:hover {

            color: #2563eb;

          }


          .cart-count {

            display: flex;

            align-items: center;

            justify-content: center;

            min-width: 21px;

            height: 21px;

            padding: 2px 6px;

            background-color: #ff7800;

            color: white;

            border-radius: 50px;

            font-size: 0.75rem;

            font-weight: 700;

          }


          /* =========================
             LOGOUT
          ========================== */

          .logout-btn {

            color: #dc2626;

            background: transparent;

            border: none;

            font-size: 1rem;

            font-weight: 600;

            cursor: pointer;

            padding: 0;

            transition:
              color 0.2s ease;

          }


          .logout-btn:hover {

            color: #991b1b;

          }


          /* =========================
             HAMBURGER
          ========================== */

          .hamburger {

            display: none;

            flex-direction: column;

            justify-content:
              space-between;

            width: 25px;

            height: 18px;

            background: transparent;

            border: none;

            cursor: pointer;

            padding: 0;

          }


          .hamburger span {

            width: 100%;

            height: 3px;

            background-color: #0f172a;

            border-radius: 2px;

          }


          /* =========================
             MOBILE
          ========================== */

          @media (max-width: 768px) {

            .hamburger {

              display: flex;

            }


            .nav-links-container {

              display:
                ${isOpen ? 'flex' : 'none'};

              flex-direction: column;

              position: absolute;

              top: 100%;

              left: 0;

              width: 100%;

              background-color: #ffffff;

              padding: 20px 0;

              box-shadow:
                0 4px 10px
                rgba(0,0,0,0.1);

              gap: 18px;

              border-top:
                1px solid #e2e8f0;

            }

          }

        `}
      </style>


      <nav id="navbar">


        {/* =========================
            LOGO
        ========================== */}

        <Link
          to="/"
          className="nav-logo"
          onClick={closeMenu}
        >

          <img
            src="/image.png"
            alt="Ezy Cart"
          />

        </Link>


        {/* =========================
            HAMBURGER
        ========================== */}

        <button
          className="hamburger"
          onClick={toggleMenu}
          aria-label="Toggle Navigation"
        >

          <span></span>

          <span></span>

          <span></span>

        </button>


        {/* =========================
            NAVIGATION LINKS
        ========================== */}

        <div className="nav-links-container">


          {/* HOME */}

          <Link
            to="/"
            className="connection"
            onClick={closeMenu}
          >
            Home
          </Link>


          {/* PRODUCTS */}

          <Link
            to="/products"
            className="connection"
            onClick={closeMenu}
          >
            Products
          </Link>


          {/* CART */}

          <Link
            to="/cart"
            className="cart-link"
            onClick={closeMenu}
          >

            Cart

            {cartCount > 0 && (

              <span className="cart-count">
                {cartCount}
              </span>

            )}

          </Link>


          {/* LOGIN / LOGOUT */}

          {!isLoggedIn ? (

            <Link
              to="/login"
              className="connection"
              onClick={closeMenu}
            >
              Login
            </Link>

          ) : (

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>

          )}


        </div>

      </nav>

    </>

  )

}


export default Navbar   
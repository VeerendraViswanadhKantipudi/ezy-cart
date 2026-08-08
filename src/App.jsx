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

  return (

    <>

      <Navbar />


      <Routes>

        {/* PUBLIC ROUTES */}

        <Route
          path="/"
          element={<Home />}
        />


        <Route
          path="/products"
          element={<Products />}
        />


        <Route
          path="/products/:id"
          element={<SingleProduct />}
        />


        <Route
          path="/login"
          element={<Login />}
        />


        {/* PROTECTED CART */}

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />

      </Routes>

    </>

  )
}


export default App
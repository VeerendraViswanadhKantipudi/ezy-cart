import React, {
  useState
} from 'react'

import {
  useNavigate
} from 'react-router-dom'


function Login() {

  const navigate = useNavigate()


  const [username, setUsername] =
    useState('')

  const [password, setPassword] =
    useState('')


  function handleLogin(e) {

    e.preventDefault()


    if (!username || !password) {

      alert(
        'Please enter username and password'
      )

      return
    }


    // Save login information

    localStorage.setItem(
      'userinfo',
      username
    )


    // Redirect to Home

    navigate('/')

  }


  return (

    <main className="login-page">

      <div className="login-card">


        <div className="login-header">

          <h1>
            Welcome Back
          </h1>

          <p>
            Login to your Ezy Cart account
          </p>

        </div>


        <form onSubmit={handleLogin}>


          <label>
            Username
          </label>


          <input
            type="text"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            placeholder="Enter username"
          />


          <label>
            Password
          </label>


          <input
            type="password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            placeholder="Enter password"
          />


          <button type="submit">
            Login
          </button>


        </form>

      </div>

    </main>

  )
}


export default Login  
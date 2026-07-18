import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Login from './Login'
import Signin from './Signin'
import Home from './Home'
import { signOut } from 'firebase/auth'
import { auth } from '../Config/firebaseConfig'



const Navbar = () => {


  const Navigate = useNavigate()

  const handleLogout = () => {
    signOut(auth).then(() => {
      Navigate('/Login')
    }).catch((error) => {
      console.log(error);

    })
  }
  return (
  <nav style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    backgroundColor: "#2563eb",
    color: "white"
  }}>

    <h2 style={{ margin: 0 }}>
      Todo App
    </h2>


    <div style={{
      display: "flex",
      alignItems: "center",
      gap: "25px"
    }}>

      <Link
        to="/"
        style={{
          color: "white",
          textDecoration: "none",
          fontSize: "17px"
        }}
      >
        Home
      </Link>


      <Link
        to="/Login"
        style={{
          color: "white",
          textDecoration: "none",
          fontSize: "17px"
        }}
      >
        Login
      </Link>


      <Link
        to="/Signin"
        style={{
          color: "white",
          textDecoration: "none",
          fontSize: "17px"
        }}
      >
        Signup
      </Link>


      <button
        onClick={handleLogout}
        style={{
          backgroundColor: "white",
          color: "#2563eb",
          border: "none",
          padding: "8px 15px",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "15px"
        }}
      >
        Logout
      </button>

    </div>

  </nav>
)
}

export default Navbar
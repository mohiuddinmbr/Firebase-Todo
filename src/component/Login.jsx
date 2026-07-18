import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../Config/firebaseConfig'

const Login = () => {

    const [email , setEmail] = useState('') 
    const [password , setPassword] = useState('') 
    const [Massage , setMessage] = useState('') 

    const Navigate = useNavigate()


     function handleLogin(e){
        e.preventDefault()

        signInWithEmailAndPassword(auth , email , password)

        .then((userData)=>{
            const user = userData.user
            console.log("user has logged in seccessfuly." , user);
            Navigate('/')
            
        })
        .catch(error =>{
            setMessage(error)
            console.log(error);
            
        })
    }
  return (
  <div style={{
    minHeight: "100vh",
    backgroundColor: "#f3f4f6",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px"
  }}>

    <div style={{
      width: "400px",
      backgroundColor: "white",
      padding: "35px",
      borderRadius: "12px",
      boxShadow: "0px 5px 15px rgba(0,0,0,0.1)"
    }}>

      <h1 style={{
        textAlign: "center",
        color: "#2563eb",
        marginBottom: "25px"
      }}>
        Login
      </h1>


      <form onSubmit={handleLogin}>

        <input
          type="email"
          placeholder="Write your email here"
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "16px",
            boxSizing: "border-box"
          }}
        />


        <br /><br />


        <input
          type="password"
          placeholder="Write your password here"
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "16px",
            boxSizing: "border-box"
          }}
        />


        <br /><br />


        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "17px",
            cursor: "pointer"
          }}
        >
          Login
        </button>

      </form>


      {Massage && (
        <p style={{
          color: "red",
          marginTop: "20px",
          textAlign: "center"
        }}>
          {Massage.message}
        </p>
      )}

    </div>

  </div>
)
}

export default Login
  import { createUserWithEmailAndPassword } from 'firebase/auth';
  import { Link, useNavigate } from 'react-router-dom';
  import { auth, db } from '../Config/firebaseConfig'
  import React, { useState } from 'react'
  import Login from './Login';
  import Home from './Home';
  import { collection, addDoc, Timestamp } from "firebase/firestore";

  const Signin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setmassage] = useState('');
    const [name, setName] = useState('')

    const navigate = useNavigate()


    const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;

      console.log(user);

      await addDoc(collection(db, "users"), {
        name,
        email,
        uid: user.uid,
        activatedAt: Timestamp.fromDate(new Date())
      });

      console.log("User data saved successfully.");
      

      navigate('/')
    } catch (error) {
      setmassage(error.message);
      console.log(error.message);
    }
  };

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

        <h2 style={{
          textAlign: "center",
          color: "#2563eb",
          marginBottom: "25px"
        }}>
          Create Account
        </h2>


        <form onSubmit={handleSignup}>

          <input
            type="text"
            value={name}
            placeholder="Write your name here"
            onChange={(e) => setName(e.target.value)}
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
            type="email"
            placeholder="Email"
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
            placeholder="Password"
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
            Sign Up
          </button>

        </form>


        {message && (
          <p style={{
            marginTop: "20px",
            color: "red",
            textAlign: "center"
          }}>
            {message}
          </p>
        )}

      </div>

    </div>
  )
  }

  export default Signin
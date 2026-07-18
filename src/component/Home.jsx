import React, { useEffect, useId, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Signin from './Signin'
import { onAuthStateChanged } from 'firebase/auth'
import { auth, db } from '../Config/firebaseConfig'
import Login from './Login'
import { addDoc, collection, getDocs, orderBy, query, Timestamp, where } from 'firebase/firestore'



const Home = () => {

  const [userUid, setUseruid] = useState()

  const Navigate = useNavigate()
  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        const uid = user.uid;
        setUseruid(user.uid)
        console.log('User id ===', uid);
        getData(uid)

      } else {
        Navigate('/Login')


      }
    });
  }, [])

  const [todo, setTodo] = useState([])
  const [input, setInput] = useState('')
  const [desc, setDesc] = useState('')

  async function addtodo(e) {
    e.preventDefault()



    const newTodo = {
      input,
      desc,
      userUid,

    }

    setTodo([...todo, newTodo])
    console.log(todo);
    setInput('')
    setDesc('')

    await addDoc(collection(db, "todos"), {
      ...newTodo,
      activatedAt: Timestamp.fromDate(new Date())

    });


  }

  const getData = async (uid) => {
    const q = query(
      collection(db, "todos"),
      where("userUid", "==", uid),
      orderBy("activatedAt", "asc")
    );

    const fireDocs = await getDocs(q);

    const docsArr = [];

    fireDocs.forEach((doc) => {
      docsArr.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    setTodo(docsArr);
  }
  return (
  <div style={{
    minHeight: "100vh",
    backgroundColor: "#f3f4f6",
    padding: "40px"
  }}>

    <div style={{
      maxWidth: "700px",
      margin: "auto",
      backgroundColor: "#ffffff",
      padding: "30px",
      borderRadius: "12px",
      boxShadow: "0px 5px 15px rgba(0,0,0,0.1)"
    }}>

      <h1 style={{
        textAlign: "center",
        color: "#2563eb",
        marginBottom: "30px"
      }}>
        Todo App
      </h1>


      <form onSubmit={addtodo}>

        <input
          type="text"
          placeholder="Write any Todo here."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "16px",
            outline: "none"
          }}
        />


        <br /><br />


        <textarea
          value={desc}
          onChange={e => setDesc(e.target.value)}
          placeholder="Write the todo description"
          rows="5"
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "16px",
            outline: "none",
            resize: "none"
          }}
        />


        <br /><br />


        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            border: "none",
            borderRadius: "8px",
            backgroundColor: "#2563eb",
            color: "white",
            fontSize: "17px",
            cursor: "pointer"
          }}
        >
          Add Todo
        </button>

      </form>


      <hr style={{ margin: "30px 0" }} />


      <h2 style={{
        color: "#333"
      }}>
        Your Todos
      </h2>


      {
        todo.map((item, index) => {
          return (
            <div
              key={index}
              style={{
                backgroundColor: "#f9fafb",
                padding: "15px",
                marginTop: "15px",
                borderRadius: "10px",
                borderLeft: "5px solid #2563eb"
              }}
            >

              <h2 style={{
                margin: "0 0 10px 0",
                color: "#111827"
              }}>
                {item.input}
              </h2>

              <p style={{
                color: "#4b5563",
                margin: 0
              }}>
                {item.desc}
              </p>

            </div>
          )
        })
      }

    </div>

  </div>
)
}

export default Home
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter ,Routes , Route } from 'react-router-dom'
import Login from './component/Login.jsx'
import Signin from './component/Signin.jsx'
import Home from './component/Home.jsx'
import Navbar from './component/Navbar.jsx'



createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Navbar />
    <Routes>
    <Route path='/' element={<Home />}/>
      <Route path='/Login' element={<Login />}/>
      <Route path='/Signin' element={<Signin />}/>
    </Routes>
  </BrowserRouter>
)

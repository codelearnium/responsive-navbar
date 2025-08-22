import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'

import { Home } from "./components/pages/Home"
import { About } from "./components/pages/About"
import { Blog } from "./components/pages/Blog"
import { Products } from "./components/pages/Products"
import { Login } from "./components/pages/Login"

function App() {

  return (<div>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/blog' element={<Blog/>}/>
      <Route path='/producs' element={<Products/>}/>
      <Route path='/login' element={<Login/>}/>
    </Routes>
  </div>

  )
}

export default App

import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import "../style/styles.css"

const Routing = () => {
  return (
   <BrowserRouter>
        <Routes>
            <Route path='/' element={<Home/>}/>
        </Routes>
   </BrowserRouter>
  )
}

export default Routing
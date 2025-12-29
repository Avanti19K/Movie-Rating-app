import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './components/HomeMovie'
import AddMovie from './components/AddMovie'
import ShowMovie from './components/ShowMovie'
import EditMovie from './components/EditMovie'

import 'bootstrap/dist/css/bootstrap.min.css'

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddMovie />} />
        <Route path="/movie/:id" element={<ShowMovie />} />
        <Route path="/movie/edit/:id" element={<EditMovie />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App

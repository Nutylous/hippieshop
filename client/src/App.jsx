import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './components/Home'
import Catalog from './components/Catalog'
import Cart from './components/Cart'
import AdminPanel from './components/AdminPanel'
import Login from './components/Login'

export default function App(){
  return (
    <div className="min-h-screen bg-gradient-to-b from-hippieYellow/20 via-hippieGreen/10 to-hippieYellow/10 text-gray-800">
      <Header />
      <main className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/catalog" element={<Catalog/>} />
          <Route path="/cart" element={<Cart/>} />
          <Route path="/admin" element={<AdminPanel/>} />
          <Route path="/login" element={<Login/>} />
        </Routes>
      </main>
    </div>
  )
}

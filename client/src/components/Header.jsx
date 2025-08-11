import React from 'react'
import { Link } from 'react-router-dom'

export default function Header(){
  return (
    <header className="bg-hippieYellow/80 shadow-md py-4 mb-4">
      <div className="container mx-auto flex items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-hippieGreen flex items-center justify-center text-white font-bold">✿</div>
          <div>
            <div className="text-2xl font-bold hippie-title">HippieShop</div>
            <div className="text-sm -mt-1">Peace, love & nature</div>
          </div>
        </Link>

        <nav className="flex items-center gap-4">
          <Link to="/catalog" className="hover:underline">Catalogue</Link>
          <Link to="/cart" className="hover:underline">Panier</Link>
          <Link to="/admin" className="hover:underline">Espace Admin</Link>
        </nav>
      </div>
    </header>
  )
}

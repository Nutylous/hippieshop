import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div className="text-center py-8">
      <h1 className="text-4xl font-bold hippie-title">Bienvenue chez HippieShop</h1>
      <p className="mt-4 max-w-2xl mx-auto">Ambiance années 60 — produits éthiques, coton bio, amour et bonne humeur.</p>
      <Link to="/catalog" className="inline-block mt-6 px-6 py-3 rounded-full bg-hippieGreen text-white">Voir le catalogue</Link>
    </div>
  )
}

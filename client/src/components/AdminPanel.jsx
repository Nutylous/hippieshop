import React, {useEffect, useState} from 'react'
import api from '../utils/api'

export default function AdminPanel(){
  const [products,setProducts] = useState([])
  useEffect(()=>{
    const token = localStorage.getItem('token');
    if(token) api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    api.get('/api/products').then(r=> setProducts(r.data)).catch(()=>{});
  },[])

  return (
    <div>
      <h1 className="text-3xl font-bold">Espace Admin</h1>
      <p className="mt-2">CRUD produits, Ledger, commandes — les routes back existent, à brancher si besoin.</p>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-white rounded-lg shadow">Section Produits (liste / edit)
          <ul className="mt-3">
            {products.map(p=> <li key={p.id} className="py-2">{p.title} — stock: {p.stock}</li>)}
          </ul>
        </div>
        <div className="p-4 bg-white rounded-lg shadow">Section Commandes / Ledger</div>
      </div>
    </div>
  )
}

import React, {useEffect, useState} from 'react'
import api from '../utils/api'
import ProductCard from './ProductCard'

export default function Catalog(){
  const [products,setProducts] = useState([])
  useEffect(()=>{
    api.get('/api/products').then(r=> setProducts(r.data)).catch(()=>{});
  },[])
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Catalogue</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {products.map(p=> <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}

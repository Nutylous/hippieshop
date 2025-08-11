import React from 'react'

export default function ProductCard({product}){
  const priceEur = (product.price/100).toFixed(2);
  const handleAdd = ()=>{
    const cart = JSON.parse(localStorage.getItem('cart')||'[]');
    const idx = cart.findIndex(i=>i.id===product.id);
    if(idx>=0) cart[idx].quantity += 1; else cart.push({id:product.id, title:product.title, price:product.price, quantity:1});
    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cart_updated'));
  }
  return (
    <article className="bg-white p-4 rounded-2xl shadow-md border-2 border-amber-100">
      <img src={product.image||'/placeholder.png'} alt="" className="w-full h-48 object-cover rounded-lg mb-3" />
      <h3 className="font-bold text-lg">{product.title}</h3>
      <p className="text-sm text-gray-600">{product.description}</p>
      <div className="flex items-center justify-between mt-3">
        <div className="text-xl font-bold">€{priceEur}</div>
        <div className="text-sm">Stock: {product.stock}</div>
      </div>
      <div className="mt-3 flex gap-2">
        <button onClick={handleAdd} className="px-3 py-1 rounded-full bg-hippieGreen text-white">Ajouter</button>
        <button className="px-3 py-1 rounded-full border">Voir</button>
      </div>
    </article>
  )
}

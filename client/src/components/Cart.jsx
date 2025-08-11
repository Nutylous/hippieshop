import React, {useEffect, useState} from 'react'
import api from '../utils/api'

function fmt(cents){ return (cents/100).toFixed(2) }

export default function Cart(){
  const [cart,setCart] = useState([])
  useEffect(()=>{
    setCart(JSON.parse(localStorage.getItem('cart')||'[]'))
    const onUpdate = ()=> setCart(JSON.parse(localStorage.getItem('cart')||'[]'))
    window.addEventListener('cart_updated', onUpdate)
    return ()=> window.removeEventListener('cart_updated', onUpdate)
  },[])

  const remove = (id)=>{
    const c = cart.filter(i=>i.id!==id);
    localStorage.setItem('cart', JSON.stringify(c));
    setCart(c);
  }

  const checkout = async ()=>{
    const token = localStorage.getItem('token');
    if(!token){ alert('Connecte-toi avant de commander'); return }
    try{
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      const proms = cart.map(i=> api.get(`/api/products/${i.id}`).then(r=>({id:i.id, price:r.data.price, quantity:i.quantity})))
      const resolved = await Promise.all(proms);
      const payload = { items: resolved.map(r=>({product_id:r.id, quantity:r.quantity})) };
      const res = await api.post('/api/orders', payload);
      if(res.data.ok){
        alert('Commande passée! id: '+res.data.orderId);
        localStorage.removeItem('cart');
        window.dispatchEvent(new Event('cart_updated'));
      }
    }catch(e){
      alert('Erreur: '+ (e.response?.data?.error || e.message));
    }
  }

  const total = cart.reduce((s,i)=> s + i.price*i.quantity, 0);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Panier</h1>
      {cart.length===0 ? <p>Ton panier est vide.</p> : (
        <div>
          <ul className="space-y-3">
            {cart.map(i=> (
              <li key={i.id} className="p-3 bg-white rounded shadow flex justify-between items-center">
                <div>
                  <div className="font-bold">{i.title}</div>
                  <div className="text-sm">{i.quantity} × €{fmt(i.price)}</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={()=>remove(i.id)} className="px-3 py-1 rounded-full border">Supprimer</button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 text-right">
            <div className="text-xl font-bold">Total: €{fmt(total)}</div>
            <button onClick={checkout} className="mt-2 px-4 py-2 rounded-full bg-hippieOrange text-white">Commander</button>
          </div>
        </div>
      )}
    </div>
  )
}

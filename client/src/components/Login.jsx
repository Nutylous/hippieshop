import React, {useState} from 'react'
import api, { setToken } from '../utils/api'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const nav = useNavigate();
  const submit = async (e)=>{
    e.preventDefault();
    try{
      const res = await api.post('/api/auth/login',{email,password});
      localStorage.setItem('token', res.data.token);
      setToken(res.data.token);
      alert('Bienvenue '+(res.data.name||res.data.role));
      nav('/');
    }catch(e){
      alert('Erreur: '+ (e.response?.data?.error || e.message));
    }
  }
  return (
    <form onSubmit={submit} className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Connexion</h2>
      <input className="w-full p-2 border mb-3" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input type="password" className="w-full p-2 border mb-3" placeholder="Mot de passe" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="px-4 py-2 rounded-full bg-hippieGreen text-white">Se connecter</button>
    </form>
  )
}

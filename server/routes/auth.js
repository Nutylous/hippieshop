const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { v4: uuid } = require('uuid');
const { secret } = require('../middleware/auth');

router.post('/register', async (req,res)=>{
  const { email, password, name } = req.body;
  if(!email||!password) return res.status(400).json({error:'Missing'});
  const hash = await bcrypt.hash(password,10);
  const id = uuid();
  try{
    db.prepare('INSERT INTO users (id,email,password_hash,role,name) VALUES (?,?,?,?,?)')
      .run(id,email,hash,'client',name||null);
    res.json({ok:true});
  }catch(e){
    res.status(400).json({error:'Email exists'});
  }
});

router.post('/login', async (req,res)=>{
  const { email, password } = req.body;
  const row = db.prepare('SELECT id,email,password_hash,role,name FROM users WHERE email=?').get(email);
  if(!row) return res.status(400).json({error:'Invalid'});
  const ok = await bcrypt.compare(password, row.password_hash);
  if(!ok) return res.status(400).json({error:'Invalid'});
  const token = jwt.sign({id:row.id,email:row.email,role:row.role,name:row.name}, secret, {expiresIn:'8h'});
  res.json({token,role:row.role,name:row.name});
});

module.exports = router;

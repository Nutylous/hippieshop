const express = require('express');
const router = express.Router();
const db = require('../db');
const { v4: uuid } = require('uuid');
const { authMiddleware } = require('../middleware/auth');

router.post('/', authMiddleware(['client','employee','admin']), (req, res) => {
  const userId = req.user.id;
  const { items } = req.body;
  if(!items || !items.length) return res.status(400).json({error:'No items'});

  const insertOrder = db.prepare('INSERT INTO orders (id,user_id,total) VALUES (?,?,?)');
  const insertItem = db.prepare('INSERT INTO order_items (id,order_id,product_id,quantity,price) VALUES (?,?,?,?,?)');
  const updateStock = db.prepare('UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?');
  const getProduct = db.prepare('SELECT price,stock FROM products WHERE id=?');

  const total = items.reduce((s,i)=> s + (getProduct.get(i.product_id).price * i.quantity), 0);
  const orderId = uuid();

  const trx = db.transaction(()=>{
    insertOrder.run(orderId, userId, total);
    for(const it of items){
      const prod = getProduct.get(it.product_id);
      if(!prod) throw new Error('Product not found '+it.product_id);
      if(prod.stock < it.quantity) throw new Error('Out of stock for '+it.product_id);
      updateStock.run(it.quantity, it.product_id, it.quantity);
      insertItem.run(uuid(), orderId, it.product_id, it.quantity, prod.price);
    }
    db.prepare('INSERT INTO ledger (id,type,amount,note) VALUES (?,?,?,?)')
      .run(uuid(),'sale', total, 'Order '+orderId);
  });

  try{
    trx();
    res.json({ok:true,orderId});
  }catch(e){
    res.status(400).json({error:e.message});
  }
});

router.get('/', authMiddleware(['admin','employee']), (req,res)=>{
  const rows = db.prepare("SELECT o.*, u.email as user_email FROM orders o LEFT JOIN users u ON u.id=o.user_id ORDER BY created_at DESC").all();
  res.json(rows);
});

module.exports = router;

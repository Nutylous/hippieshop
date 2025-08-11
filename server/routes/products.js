const express = require('express');
const router = express.Router();
const db = require('../db');
const { v4: uuid } = require('uuid');
const { authMiddleware } = require('../middleware/auth');

router.get('/', (req, res) => {
  const rows = db.prepare('SELECT id,title,description,price,stock,image FROM products').all();
  res.json(rows);
});

router.get('/:id', (req,res)=>{
  const row = db.prepare('SELECT * FROM products WHERE id=?').get(req.params.id);
  if(!row) return res.status(404).json({error:'Not found'});
  res.json(row);
});

router.post('/', authMiddleware(['admin','employee']), (req, res) => {
  const { title, description, price, stock, image } = req.body;
  const id = uuid();
  db.prepare('INSERT INTO products (id,title,description,price,stock,image) VALUES (?,?,?,?,?,?)')
    .run(id,title,description,price,stock,image);
  res.json({ok:true,id});
});

router.put('/:id', authMiddleware(['admin','employee']), (req, res) => {
  const { id } = req.params;
  const { title, description, price, stock, image } = req.body;
  db.prepare('UPDATE products SET title=?,description=?,price=?,stock=?,image=? WHERE id=?')
    .run(title,description,price,stock,image,id);
  res.json({ok:true});
});

router.delete('/:id', authMiddleware(['admin','employee']), (req, res) => {
  db.prepare('DELETE FROM products WHERE id=?').run(req.params.id);
  res.json({ok:true});
});

module.exports = router;

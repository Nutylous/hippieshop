const express = require('express');
const router = express.Router();
const db = require('../db');
const { authMiddleware } = require('../middleware/auth');

router.get('/ledger', authMiddleware(['admin','employee']), (req,res)=>{
  const rows = db.prepare('SELECT * FROM ledger ORDER BY created_at DESC').all();
  const totals = db.prepare("SELECT SUM(CASE WHEN type='sale' THEN amount ELSE 0 END) as sales, SUM(CASE WHEN type='expense' THEN amount ELSE 0 END) as expenses FROM ledger").get();
  res.json({rows,totals});
});

module.exports = router;

const express = require('express');
const cors = require('cors');
const bodyParser = require('express').json;
const db = require('./db');
const fs = require('fs');
const path = require('path');

const schema = fs.readFileSync(path.join(__dirname,'migrations','schema.sql'),'utf8');
db.exec(schema);

const app = express();
app.use(cors());
app.use(bodyParser());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/admin', require('./routes/admin'));

app.get('/api/health', (req,res)=> res.json({ok:true,ts:Date.now()}));

const port = process.env.PORT || 4000;
app.listen(port, ()=> console.log('Server listening on', port));

const db = require('./db');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcrypt');
const { v4: uuid } = require('uuid');

const schema = fs.readFileSync(path.join(__dirname,'migrations','schema.sql'),'utf8');
db.exec(schema);

(async()=>{
  const pwHash = await bcrypt.hash('admin123', 10);
  const id = uuid();
  db.prepare('INSERT OR IGNORE INTO users (id,email,password_hash,role,name) VALUES (?,?,?,?,?)')
    .run(id,'admin@hippieshop.local', pwHash, 'admin','Root Admin');

  const p1 = ['p1','Tee-shirt Flower Power','Tee-shirt coton bio, motif fleurs',2500,30,'/images/tee1.jpg'];
  const p2 = ['p2','Coussin Peace','Coussin tricoté, motif peace',4500,12,'/images/cushion1.jpg'];
  db.prepare('INSERT OR IGNORE INTO products (id,title,description,price,stock,image) VALUES (?,?,?,?,?,?)').run(...p1);
  db.prepare('INSERT OR IGNORE INTO products (id,title,description,price,stock,image) VALUES (?,?,?,?,?,?)').run(...p2);

  console.log('Seed finished. Admin: admin@hippieshop.local / admin123');
  process.exit(0);
})();

const mysql2 = require('mysql2');
let db = mysql2.createConnection({
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: '',
    database: 'pharmacy_products',
})
db.connect((db_err)=>{
    if (db_err) {
        console.log('❌ cannot connect with database', db_err);
    } else {
        console.log('✅ connect with database');
    }
})
module.exports = db
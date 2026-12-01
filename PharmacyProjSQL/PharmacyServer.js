const express = require('express');
const cors = require('cors');
const db = require('./db');
const app = express();
app.listen('3003')
app.use(cors());
// ============== POSTING MIDICINE DATA =====================
let RequestPost = async function (req, res, next) {
    try {
        let Body = "";
        for await (const chunk of req) {
            Body += chunk;
        }
        let ValueArr = Object.values(JSON.parse(Body))
        req.body = Body;
        db.execute('INSERT INTO products (Barcode,Name,company,quantity,price,expiry,description) VALUES (?,?,?,?,?,?,?)', ValueArr, (error, result, field) => {
            if (error) {
                return res.status(500).json({ msg: "Something wrong in Database" });
            }
            return res.status(300).json({ msg: "We Add Your Product in Database" });
        })
    } catch (error) {
        console.log(error.message)
    }
}
app.post('/post', RequestPost)
// ============== GET MIDICINE DATA ========================
let RequestGet = async function (req, res, next) {
    try {
        db.execute('SELECT * FROM products', (error, result, field) => {
            res.json(result);
        })
    } catch (error) {
        console.log(error.message)
    }
}
app.get('/getProd', RequestGet)
// ============= UPDATE MEDICINE ===========================
// ============= DELETE MEDICINE ===========================
let RequestDel = async function (req, res, next) {
    try {
        let Id = req.params.id;
        db.execute('DELETE FROM products WHERE Barcode = ?', [Id], (err, result, fieds) => {
            if (err) {
                return res.status(500).json('Something wrong Please wait' , err);
            }
            return res.status(300).json('we delete this product from database');

        })
    } catch (error) {
        console.log(error)
    }
}
app.delete('/DeleteProduct/:id', RequestDel)
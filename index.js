const express = require('express');
const app = express();
const path = require('path');

// View Engine
app.set('view engine', 'ejs');

// Middleware
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

// Home Page
app.get('/', (req, res) => {
    res.render('home');
});

// GET Method
app.get('/productForm', (req, res) => {

    let product = req.query;

    if(product.price && product.discount){
        product.finalPrice = product.price - (product.price * product.discount / 100);
    }

    res.render('productForm', { product });
});

// POST Method
app.post('/productForm', (req, res) => {

    let product = req.body;

    if(product.price && product.discount){
        product.finalPrice = product.price - (product.price * product.discount / 100);
    }

    res.render('productForm', { product });
});

// 404
app.use((req, res) => {
    res.status(404).send('404 Page Not Found');
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});

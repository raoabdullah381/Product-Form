const express = require('express');
const mongoose = require('mongoose');
const productRoutes = require('./routes/productRoutes');

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(express.static('uploads'));

mongoose.connect('mongodb://localhost:27017/productdb')
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log('DB Connection Error:', err));

app.use('/products', productRoutes);

app.get('/', (req, res) => {
    res.json({message:'Welcome to E-commerce API'});
});

app.use((req, res) => {
    res.status(404).json({err: 'Route not Found'});
});

app.use((err, req, res, next) => {
    console.log(err.stack);
    res.status(500).json({error: err.message});
});

module.exports = app;
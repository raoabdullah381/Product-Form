const express = require('express');
const uploads = require('../middlewares/upload');
const {createProduct} = require('../controllers/productController');

const router = express.Router();

router.post('/create', uploads.array("iamges", 5), createProduct);

module.exports = router;
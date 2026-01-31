const Product = require('../models/product');
exports.createProduct = async (req, res) => {
    try{
        let images = [];
        if(req.files && req.files.length > 0){
            images = req.files.map((f) => f.path);
        }

        let tags = []
        if (req.body.tags) {
          try {
            tags = JSON.parse(req.body.tags)
          } catch (e) {
            tags = []
          }
        }
        const product = await Product.create({
            ...req.body,
            tags: tags,
            images,
            finalPrice: req.body.price - req.body.discount
        });

        res.status(201).json({message: "product Created", product: product });
    } catch (err) {
        res.status(500).json({error: err.message});
    }
};




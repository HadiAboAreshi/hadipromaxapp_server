const PRODUCT_MODEL = require("../modules/product.modules");

const createProduct = ( req, res) =>{
    const{name, brand, price} = req.body
PRODUCT_MODEL.create({name, brand, price}).then((response) =>{
    res.status(200).json({
        messaeg: response,
       error: false
    })
}).catch((e) =>{
    res.status(500).json({
        messaeg: e,
        error: true
    });
  });
};

const getAllproduct = (req, res) => {
    PRODUCT_MODEL.find().then((response) => {
        res.status(200).json({
            message: response,
            error: false
        });
    }).catch((e) => {
        res.status(500).json({
            message: e,
            error: true
        });
    });
};

const updateProduct = (req, res) => {
    PRODUCT_MODEL.findByIdAndUpdate(req.params.id, req.body).then((response) => {
        res.status(200).json({
            message: response,
            error: false
        });
    }).catch((e) => {
        res.status(500).json({
            message: e,
            error: true
        });
    });
};

const deleteProduct = (req, res) => {
    PRODUCT_MODEL.findByIdAndDelete(req.params.id).then((response) => {
        res.status(200).json({  
            message: response,
            error: false
        });
    }).catch((e) => {
        res.status(500).json({
            message: e,
            error: true
        });
    });
};

module.exports ={
    createProduct,
    getAllproduct,
    updateProduct,
    deleteProduct
};



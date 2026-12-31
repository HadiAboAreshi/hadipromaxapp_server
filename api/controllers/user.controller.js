const USER_MODEL = require("../modules/user.module")

const helloworld = (req, res) => {
    res.status(200).json({
        msg : "hadi",
    });
}

const getAllUsers = (req, res) => {
    USER_MODEL.find().then((response) => {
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
const updateUser = (req, res) => {
 USER_MODEL.findByIdAndUpdate(req.Params.id, req.body).then((response) => {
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
const deleteUser = (req, res) => {
 USER_MODEL.findByIdAndDelete(req.Params.id).then((response) => {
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

const createUser = ( req, res) =>{
    const{userName, email, password, bd} =req.body
USER_MODEL.create({userName, email, password, bd}).then((response) =>{
    res.status(200).json({
        messaeg: response,
       error: false
        
    })
}).catch((e) =>{
    res.status(500).json({
        messaeg: e,
        error: true
    })
  })
}
module.exports ={
    getAllUsers,
    createUser,
    helloworld,
    updateUser,
    deleteUser
};
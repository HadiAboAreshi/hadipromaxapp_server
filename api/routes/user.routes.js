const { Router } = require("express");
const { createUser,getAllUsers,updateUser,deleteUser, helloworld } = require("../controllers/user.controller");

const USER_ROUTER = Router()

USER_ROUTER.get("/", helloworld)
USER_ROUTER.get("/getAllUsers", getAllUsers)
USER_ROUTER.post("/createUser", createUser)
USER_ROUTER.put("/updateUser/:id", updateUser)
USER_ROUTER.delete("/deleteUser/:id", deleteUser)

module.exports = USER_ROUTER     
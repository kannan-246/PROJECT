const express = require("express")
const userRouter = express.Router()

const { addUser, getUser, removeUser, loginUser } = require("../controller/userController")

userRouter.post("/add" , addUser)
userRouter.get("/users" , getUser)
userRouter.delete("/delete/:id" , removeUser)
userRouter.post("/login" , loginUser)

module.exports = userRouter
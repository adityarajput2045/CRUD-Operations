require("dotenv").config()
const express = require("express")
const app = express();
const userRouter = require("./routes/userRoutes")
const connectDB = require("./config/database")

app.use(express.json())
app.use(express.urlencoded({extended:true}))

connectDB()

app.get("/",userRouter);


module.exports = app;
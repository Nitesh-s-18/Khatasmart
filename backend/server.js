const express=require("express")
const cors = require("cors");
const app=express()
const connectDB = require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()
app.use(cors())
app.use(express.json())
const userRoutes=require("./routes/userroutes")
app.use("/api/users",userRoutes)
app.get("/api/get",(req,res)=>{
    res.status(200).json({
        success:true,message:"connection success"
    })
})
app.listen((5000),()=>
{
    console.log("Server is running on port 5000")
})
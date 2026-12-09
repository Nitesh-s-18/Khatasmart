const dns=require("node:dns")
dns.setServers(["8.8.8.8","1.1.1.1"])
const express=require("express")
const cors = require("cors");
const app=express()
const connectDB = require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()
const allowedorigins=["http://localhost:5173","https://khatasmart.vercel.app"]
const corsOptions={
    origin:function(origin,callback)
    {
        if(!origin)
        {
            return callback(null,true)
        }
        else if(allowedorigins.includes(origin))
            return callback(null,true)
        else 
            callback(new Error("Not allowed by CORS"))
    },
    methods:["GET","POST","PUT","PATCH","DELETE"],
    allowedheader:["content-type","Authorization"]
}
app.use(cors(corsOptions))
app.use(express.json())
const userRoutes=require("./routes/userroutes")
const authRoutes=require("./routes/authroutes")
const errormiddleware=require("./middleware/errormiddleware")
const limiter = require("./middleware/ratelimitmiddleware");

app.use(limiter)
app.use("/api/users",limiter,userRoutes)
app.use("/api/auth",limiter,authRoutes)
app.use(errormiddleware)

app.get("/api/get",(req,res)=>{
    res.status(200).json({
        success:true,message:"connection success"
    })
})
app.listen((5000),()=>
{
    console.log("Server is running on port 5000")
})
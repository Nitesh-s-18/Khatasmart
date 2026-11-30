const mongoose=require("mongoose")

const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    mobile:Number,
    shopname:String,
    shopCategory:String,
    password:String,
    confirmpassword:String
})
module.exports=mongoose.model("User",userSchema);
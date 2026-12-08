const mongoose=require("mongoose")
const userSchema=new mongoose.Schema({
    name:
    {
        type: String,
        required: true,
        minlength:[3,"Name should be at least 3 characters"],
        trim:true
    },
    email:
    {
        type: String,
        required: true,
        unique: true,
        trim:true
    },
    mobile:
    {
        type: Number,
        required: true,
        min:[10,"Mobile number should be 10 digits"],
        trim:true
    },
    shopname:
    {
        type: String,
        required: true,
        minlength:[3,"Shop name should be at least 3 characters"],
        trim:true
    },
    shopCategory:
    {
        type: String,
        required: true,
    },
    password:
    {
        type: String,
        required: true,
        minlength:[3,"Password should be at least 3 characters"]
    },
    confirmpassword:
    {
        type: String,
        required: true,
    },
    role:{
        type:String,
        default:"user"
    },
    profilePhotoKey:{
        type:String,
        default:null
    }

})
module.exports=mongoose.model("User",userSchema);
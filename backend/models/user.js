const mongoose=require("mongoose")
const userSchema=new mongoose.Schema({
    name:
    {
        type: String,
        required: true,
        minlength:[3,"Name should be at least 3 characters"]
    },
    email:
    {
        type: String,
        required: true,
        unique: true

    },
    mobile:
    {
        type: Number,
        required: true,
        min:[10,"Mobile number should be 10 digits"]
    },
    shopname:
    {
        type: String,
        required: true,
        minlength:[3,"Shop name should be at least 3 characters"]
    },
    shopCategory:
    {
        type: String,
        required: true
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
    }
})
module.exports=mongoose.model("User",userSchema);
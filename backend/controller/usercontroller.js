const User = require("../models/user")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")


const getUsers=async(req,res)=>
{
    try
    {
        const users=await User.find().select("-password -confirmpassword")
        res.status(200).json({
            success:true,
            message:"data fetched successfully",
            data:users
        })
    }
    catch(error)
    {
        console.log(error)
       next(error)
    }
}
const getUserById=async(req,res)=>
{
    try
    {
        const userdata=await User.findById(req.user.id).select("-password -confirmpassword")
        res.status(200).json({
            success:true,
            message:"user data fetched successfully",
            data:userdata
        })
    }
    catch(error)
    {
        console.log(error)
       next(error)
    }
}

module.exports = {getUsers, getUserById}
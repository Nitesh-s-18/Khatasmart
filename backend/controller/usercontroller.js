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


const updateuserprofile=async(req,res,next)=>
{
    try
    {
        const{id,name,email,mobile,shopname,shopCategory,}=req.body
        const update={}
        if(id===undefined)
        {
            return res.status(400).json({
                success:false,
                message:"No user id found"
            })
        }
        if(name!=undefined) update.name=name
        if(email!=undefined) update.email=email
        if(mobile!=undefined) update.mobile=mobile
        if(shopname!=undefined) update.shopname=shopname
        if(shopCategory!=undefined) update.shopCategory=shopCategory

        if(Object.keys(update).length===0)
        {
            return res.status(400).json({
                success:false,
                message:"No fields to update"
            })
        }
        const updateuser=await User.findByIdAndUpdate(id,
            update,
            {
                new:true,
                runValidators:true
            }
        ).select("-password -confirmpassword")
        if(!updateuser)
        {
            return res.status(404).json({
                success:false,
                message:"User not found"
            })
        }   
        return res.status(200).json({
            success:true,
            message:"User profile updated successfully"
        })
    }
    catch(error)
    {
        next(error)
    }
}

module.exports = {getUsers, getUserById, updateuserprofile}
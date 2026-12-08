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
const uploadProfilePhoto = async (req, res) => {
  try {
    // Check whether an image was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an image"
      });
    }

    // Generate a unique filename
    const fileExtension = req.file.mimetype.split("/")[1];
    const fileName = `profile-photos/${req.user.id}/${crypto.randomUUID()}.${fileExtension}`;       

    // Upload image to S3
    const command = new PutObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: fileName,
      Body: req.file.buffer,
      ContentType: req.file.mimetype
    });

    await s3.send(command);
    const updatedUser = await User.findByIdAndUpdate(
        req.user.id,
        {
            profilePhotoKey: fileName
        },
        {
            new: true
        }
    );
    if (!updatedUser) {
        return res.status(404).json({
        success: false,
        message: "User not found"
    });
}
    return res.status(200).json({
      success: true,
      message: "Profile photo uploaded successfully",
      imageKey: fileName
    });

  } catch (error) {
    console.error("Profile photo upload error:", error);

   next(error)
  }
};
const getProfilePhoto = async (req, res) => {
  try {
    // Find the authenticated user's document
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Check whether the user has uploaded a photo
    if (!user.profilePhotoKey) {
      return res.status(404).json({
        success: false,
        message: "Profile photo not found"
      });
    }

    // Create a command to retrieve the S3 object
    const command = new GetObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: user.profilePhotoKey
    });

    // Generate a temporary URL valid for one hour
    const imageUrl = await getSignedUrl(s3, command, {
      expiresIn: 3600
    });

    return res.status(200).json({
      success: true,
      message: "Profile photo retrieved successfully",
      imageUrl
    });

  } catch (error) {
    console.error("Profile photo retrieval error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve profile photo"
    });
  }
};

module.exports = {getUsers, getUserById, updateuserprofile,uploadProfilePhoto,getProfilePhoto}
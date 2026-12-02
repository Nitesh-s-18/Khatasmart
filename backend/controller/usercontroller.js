const User = require("../models/user")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const registerUser = async(req, res) =>{
    try{
        const { name, email,mobile, shopname, shopCategory, password, confirmpassword} = req.body;

//      if(!name||!email||!mobile||!shopname||!shopCategory||!password||!confirmpassword)
// {
//     return res.status(400).json({
//         success:false,
//         message:"all fields are required"
//     })
// }
        //    console.log("before existing user check")

            const existinguser= await User.findOne({email})

            if(existinguser)
            {
                 return res.status(409).json({
                    success:false,
                    message:"user already exists",
                    data:email
                })
            }
        //  console.log("After existing user check")
        const hasedpass=await bcrypt.hash(password,10)
        const hasedconfirmpass=await bcrypt.hash(confirmpassword,10)
        
        
     if (password !== confirmpassword) {
       return res.status(400).json({
        success: false,
        message: "Passwords do not match"
    })
}

     
        const data = new User({
            name,
            email,
            mobile,
            shopname,
            shopCategory,
            password:hasedpass,
            confirmpassword:hasedconfirmpass
            
        })
     
        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){
       if(error.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: error.message
        })
       }
       if(error.code === 11000) {
        return res.status(409).json({
            success: false,
            message: "Email already exists"
        })
             
       }
       return res.status(500).json({
            success: false,
            message: "Registration failed"
        }) 
    }
}

const loginUser=async(req,res)=>{
try{
const {email,password}=req.body
const user=await User.findOne({email})
if(!user)
{
    return res.status(400).json({
        success:false,
        message:"the user not found"
    })
}
const validatepassword=await bcrypt.compare(password,user.password)
if(!validatepassword)
{

  return res.status(400).json({
    success: false,
    message: "the password is wrong"
  });
}
 const token = jwt.sign(
        {
            id: user._id,
            role: "user"
        },
        process.env.JWT_SECRET,{
            expiresIn: "1d"
        }
    )
    console.log(token)

return res.status(200).json({
    success:true,
    message:"the login successful",
    token: token,
    userdata:{
        name:user.name,
        email:user.email,
        id:user._id,
        mobile:user.mobile,
        shopname:user.shopname,
        shopCategory:user.shopCategory
    }
})

}
catch(error)
{
    console.log(error)
    return res.status(500).json({
        success: false,
        message: "Login failed"
    })
}
}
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
        return res.status(500).json({
            success: false,
            message: "Fetching users failed"
        })
    }
}


module.exports = {registerUser,loginUser,getUsers}
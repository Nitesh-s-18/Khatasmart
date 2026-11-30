const User = require("../models/user")

const registerUser = async(req, res) =>{
    try{
        const { name, email,mobile, shopname, shopCategory, password, confirmpassword} = req.body

     if(!name||!email||!mobile||!shopname||!shopCategory||!password||!confirmpassword)
{
    return res.status(400).json({
        success:false,
        message:"all fields are required"
    })
}

            const existinguser= await User.findOne({email})

            if(existinguser)
            {
                 return res.status(409).json({
                    success:false,
                    message:"user already exists",
                    data:email
                })
            }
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
            password,
            
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){
        res.status(500).json({
            success: false,
            message: "Registraiton failed",
            data: error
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

if (user.password !== password) {
  return res.status(400).json({
    success: false,
    message: "the password is wrong"
  });
}

return res.status(200).json({
    success:true,
    message:"the login successful",
    userdata:{
        name:user.name,
        email:user.email,
        id:user._id,
       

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


module.exports = {registerUser,loginUser}
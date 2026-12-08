const errormiddleware=(err,req,res,next)=>{ 
    const statuscode=err.statusCode||err.status||500
    res.status(statuscode).json({
        success:false,
        message:err.message || "Internal server error"
    })
}
module.exports=errormiddleware        
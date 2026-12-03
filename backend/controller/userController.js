const User = require("../model/users");

const getuserbyId = async(req,res)=>{
    try{
        const userdata = await User.findById(req.user.id).select("-password");
        res.status(200).json({
            success:true,
            message : "data fetched successfully",
            data : userdata
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const getjobseekers = async(req,res)=>{
    try{
        const userdata = await User.find({role:"jobseeker"}).select("name");
        res.status(200).json({
            success:true,
            message:"data fetched successfully",
            data:userdata
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

module.exports = {getuserbyId,getjobseekers}
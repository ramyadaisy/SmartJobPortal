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
const updateuserprofile = async(req,res,next) => {
    try{
        const {name,email,age} = req.body;
        const id = req.user.id;
        const update = {}

        if(id === undefined){
            return res.status(400).json({
                success:false,
                message:"Need ID to update"
            })
        }

        if(name!==undefined) update.name=name;
        if(email!==undefined) update.email=email;
        if(age!==undefined) update.age=age;

        if(Object.keys(update).length===0){
            return res.status(400).json({
                success:false,
                message:"No valid field provided for update || no new data to update"
            })
        }

        const updateduser = await User.findByIdAndUpdate(
            id,
            update,
            {
                new:true,
                runValidators:true
            }).select("-password")

        if(!updateduser){
            return res.status(404).json({
                success:false,
                message:"No user id found"
            })
        }

        res.status(200).json({
            success:true,
            message:"data updated",
            data:updateduser
        })

    }catch(error){
        next(error)
    }
}
module.exports = {getuserbyId,getjobseekers,updateuserprofile}
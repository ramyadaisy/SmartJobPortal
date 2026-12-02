const jwt = require("jsonwebtoken")
const User = require("../model/users")

const authmiddleware = async(req,res,next) => {
    try{
        const authheader = req.headers.authorization

        if(!authheader || !authheader.startsWith("Bearer ")){
            return res.status(400).json({
                success:false,
                message:"Access denied, Token required"
            })
        }

        const token = authheader.split(" ")[1]

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await User.findById(decoded.id)

        if(!user){
            return res.status(401).json({
                success:false,
                message:"User not found"
            })
        }

        req.user = user

        next()

    }catch(error){
        return res.status(401).json({
            success:false,
            message:"Invalid or Expired Token"
        })
    }
}

module.exports = authmiddleware
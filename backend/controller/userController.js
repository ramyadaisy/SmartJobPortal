const User = require("../model/users")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const dotenv = require("dotenv")
dotenv.config()
const loginUser = async(req,res) => {
    try {
        const {email,password} = req.body;
        const user = await User.findOne({email});
        if(!user) {
            return res.status(400).json({
                success:false,
                message:"No email exist"
            });
        }
        const validpassword = await bcrypt.compare(
            password, user.password
        )
        if(!validpassword){
            return res.status(400).json({
                success:false,
                message:"password incorrect"
            })
        }
        const token = jwt.sign({
            id: user._id
        },
        process.env.JWT_SECRET,{
            expiresIn: process.env.JWT_EXPIRES
        }
    )
        res.status(200).json({
            success:true,
            message:"Login Successfull",
            token :token,
            user:({
                id:user._id,
                name:user.name,
                email:user.email,
                age:user.age,
                role:user.role
            })
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:"Login failed"
        })
    }
}
const registerUser = async(req, res) => {
    try {
        const {name, email, password, age,role} = req.body
        const hasedpassword = await bcrypt.hash(password,10);
        const existinguser = await User.findOne({email})
        if(existinguser){
            return res.status(409).json({
                success : false,
                message : "User already exist"
            })
        }
        const data = new User({
            name,
            email,
            password :hasedpassword,
            age,
            role
        })
        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully"
        })

    }catch(error){
        if(error.name==="ValidationError"){
            return res.status(400).json({
                success:false,
                message:"validation error"
            })
        }
        if(error.code===11000) {
            return res.status(409).json({
                success:false,
                message:"email exists"
            })
        }
        res.status(500).json({
            success: false,
            message: "Registration failed"
        })
    }
}

module.exports = {registerUser,loginUser}
const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()
const authmiddleware = require("./middleware/authmiddleware")
const errormiddleware = require("./middleware/errorhandlemiddleware")
const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")
const limiter = require("./middleware/ratelimitmiddleware")
const app = express()

const allowedorigins = [
    "http://localhost:5173",
    "https://smart-job-portal-8zx3.vercel.app"
]
const corsOptions = {
    origin: function(origin, callback){
        if(!origin){
            return callback(null,true)
        }
        if(allowedorigins.includes(origin)){
            callback(null,true);
        } else {
            callback(new Error("Not allowed by CORS"))
        }
    },
    methods :["GET","POST","PUT","DELETE","PATCH"],
    allowedHeaders :["content-type","Authorization"]
}

app.use(cors(corsOptions))
app.use(express.json())
app.use(limiter)
app.get("/api/get",authmiddleware,(req,res)=>{
    res.json({
        success:true,
        message:"ok success"
    })
})

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

app.use(errormiddleware)

app.listen(5005, () => {
    console.log("server is running on port 5005")
})
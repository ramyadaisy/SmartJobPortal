const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()
const authmiddleware = require("./middleware/authmiddleware")
const userRoutes = require("./routes/userRoutes")

const app = express()

app.use(cors())
app.use(express.json())

app.get("/api/get",authmiddleware,(req,res)=>{
    res.json({
        success:true,
        message:"ok success"
    })
})

app.use("/api/users", userRoutes);

app.listen(5005, () => {
    console.log("server is running on port 5005")
})
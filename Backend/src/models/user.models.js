const mongoose = require("mongoose")


const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique:[true,"username Already Taken"],
        required:true
    },
    email:{
        type:String,
        unique:[true,"account Alredy existed with this email"],
        requied:true,
    },
    password:{
        type:String,
        required:true
    }
})
const userModel= mongoose.model("users",userSchema)
module.exports = userModel
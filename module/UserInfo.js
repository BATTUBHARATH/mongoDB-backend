const mongoose = require("mongoose")

const UserInfoSchema = new mongoose.Schema({
    // name,email,password
    name:{
        type:String,
        required: true
    },
    email:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true,
    }   
}) 

module.exports = mongoose.model("UserInfo", UserInfoSchema)
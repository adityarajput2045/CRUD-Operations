const mongoose = require("mongoose")
const { kMaxLength } = require("node:buffer")

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required: [ true, "Name is required"],
        trim: true,
        maxlength:[25,"Name must be 25 charater long"]
    },
    email:{
        type:String,
        require:[true,"Reuired Email"],
        unique:true,
    }
});

module.exports = mongoose.model("User",userSchema)
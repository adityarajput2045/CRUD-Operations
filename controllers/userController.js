// Logic
const User = require("../models/userModel")
exports.home = (req,res)=>{
    res.send("HELLO FROM DEIVER");
}
// module.exports = {home}

exports.createUser= async (req,res) =>{
    try {
        const {name,email} = req.body;
        //To check all the detail
        if(!name || !email){
            throw new Error("Name and email are required")
                
            
        }
        const userExists = await User.findOne({email})
        if(userExists){
            throw new Error("Email Already Exists")
            
        }
        const user = await User.create({name,email})
        res.status(203).jason({
            success:true,
            message:"User Created Successfully",
            user,
        })
    } catch (error) {
        
    }

}

exports.getUser = async (re,res)=>{
    try {
        const users = await User.find()
        re.status
    } catch (error) {
        
    }
}
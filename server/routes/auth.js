import express from "express"
import User from '../model/User.js'
import bcrypt from "bcrypt"
import jwt from 'jsonwebtoken'
const router = express.Router();
const app = express()
app.use(express.json())


router.post("/register", async (req, res)=>{
    try {
        const {name, email, password } = req.body
        const userExist = await User.findOne({email:email})
        if(userExist){
            res.status(401).json({success: false,message : "user already exists"})
        }

        const hashedPassword = await bcrypt.hash(password,10); 
        await User.create({name: name, email: email, password: hashedPassword})
        res.status(200).json({
            success: true, message: "user created", 
        })

    } catch (error) {
        res.status(500).json("registration failed")
    }

})
router.post("/login", async (req,res) =>{
    try{

        const {email, password} = req.body;
        
        const isUser = await User.findOne({email: email})
        if(!isUser){
            return res.status(404).json({success: false, message: "user does not exists"})
        }
        const checkPassword = await bcrypt.compare(password, isUser.password)
        if(!checkPassword){
           return res.status(400).json({success: false, message: " invalid credential"})
        }
        
        const token = jwt.sign({id:isUser._id},"JWT_SECRET",{expiresIn:"2h"})
        
        return  res.status(200).json({
            success:true, token, isUser:{name: isUser.name}, message: "login successful"
        })
    }catch(error){
        console.error(error);
        return res.status(500).json({success: false, message:"failed to login"})
    }
    })

export default router;
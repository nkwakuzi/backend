const user= require('../models/user.model')
const bcrypt=require('bcrypt')
require('dotenv').config()
const jwt= require('jsonwebtoken')

const RegisterUser=async(req,res)=>{
    const{name,password}=req.body

    const userExist=await user.findOne({name})

    if(userExist){
        return res.status(400).json({message:'user already exist'})
    }
    const hashpassword=await bcrypt.hash(password,10)

    const User=await user.create({name,password:hashpassword})

    res.status(201).json(User)

}


const login=async(req,res)=>{
    try {
        
   

    const {name,password}=req.body
    const userExist=await user.findOne({name})
    if(!userExist){
        return res.status(401).json({message:' user not exist'})
    }

    const ismatch=await bcrypt.compare(password,userExist.password)

    if(!ismatch){
        return res.status(401).json({message:'invalid password or username'})
    }

     const token= jwt.sign(
        {name:userExist.name}
        ,process.env.ACCESS_TOKEN_SECRET,
        {expiresIn:'1h'}
    )
    res.status(200).json({token})
    console.log('logged in')

   
    
     } catch (error) {
        throw error
        
    }

}



module.exports={
    RegisterUser,login
}

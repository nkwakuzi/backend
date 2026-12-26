const express= require('express')
const router= express.Router()
const{RegisterUser,login}=require('../controller/userr.controller')
const verifyToken=require('../middleware/auth.middleware')

router.post('/register',RegisterUser)
router.post('/login',login)
router.get('/profile',verifyToken,(req,res)=>{
    res.json({
        message:'welcome to profile',
        user:req.user
    })
})


module.exports=router
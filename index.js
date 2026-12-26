const express=require('express')
const app=express()
require('dotenv').config();
// const Product=require('./models/product.model')
const mongoose=require('mongoose') 
const productRoute=require('./routes/product.routes')
// const USer=require('./models/user.model')
const userRoute=require('./routes/user.routes')

// middleware

app.use(express.json())
app.use(express.urlencoded({extended:false}))
 
//routes

app.use('/api/products',productRoute)
app.use('/api/users',userRoute)

// db connection

mongoose.connect("mongodb://127.0.0.1:27017/crud")
.then(()=>{
    console.log('connected')
})
.catch(()=>{
    console.log('not connected')
})





 app.listen(200,()=>{
    console.log('hello there')
 })

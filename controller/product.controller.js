const Product=require('../models/product.model.js')


const getProducts= async(req,res)=>{
    const Get=await  Product.find({})
    res.status(201).json(Get) 
}

const getProduct=async(req,res)=>{
    try {
         const {id}=req.params
    const product=await Product.findById(id)
    res.status(201).json(product)
    console.log(product)
    } catch (error) {
        
    }
   
}

const createProduct=async(req,res)=>{
    try {
        const product=  await Product.create(req.body)
        res.status(200).json({message:product})
    } catch (error) {
        res.status(500).json({message:error.message})
        console.log(error)
    }
}

const updateProduct=async(req,res)=>{
    try {
    const {id}=req.params
    const product=await Product.findByIdAndUpdate(id,req.body)
    if(!product){
        return res.status(404).json({message:'product not found'})
    }
    const updateproduct=await Product.findById(id)
    res.status(201).json(updateproduct)

    }
    catch (error) {
        res.status(500).json({message:error.message})
    }
}
const deleteProduct=async(req,res)=>{
    try {
        const {id}= req.params
    const product= await Product.findByIdAndDelete(id)
    if(!product){
        return res.status(404).json({message:'product not found'})
    }
    res.status(201).json({message:'delete successfully'})
    } 
    catch (error) {
        
    }
}

module.exports={
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct
}
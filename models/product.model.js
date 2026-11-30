const mongoose=require('mongoose')

const productSchema=  mongoose.Schema({

  name:{
       type:String,
       requied:[true,'please name is required'] 
  },
  quantity:{
    type:Number,
    require:true,
    default:0
  },
  price:{
    type:Number,
    require:true,
    default:0
  }    
},
{timestamps:true}

)
const product=mongoose.model("product",productSchema)
module.exports=product 
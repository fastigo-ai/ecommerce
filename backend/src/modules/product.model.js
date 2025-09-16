const mongoose = require('mongoose')
const Category = require('./category.module')

const productSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    discountedPrice:{
        type:Number,
    },
    discountPresent:{
        type:Number,
    },
    quantity:{
        type:Number,
        required:true
    },
    brand:{
        type:String,
        
    },
    color:{
        type:string,
       
    },
    size:[{
        name:{type:String},
        quantity:{type:Number}
    }],
    imageUrl:{
        type:string,
       
    },
    ratings:[{
        type:mongoose.Schema.Types.ObjectId,
       ref:'ratings'
    }],
    reviews:[{
        type:mongoose.Schema.Types.ObjectId,
       ref:'reviews'
    }],
    numRatings:{
        type:Number,
        default:0
    },
    Category:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'categories'
    },

})

const Product = mongoose.model('products', productSchema)
module.exports=Product
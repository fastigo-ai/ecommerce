const Review = require("../modules/review.module.js")

const productService=require('../services/product.service.js')
async function createRating(reqData, user) {
    const product = await productService.findProductById(req, productId)
    const rating = new Review({
        user:user._id,
        product:product._id,
        review:reqData.rating,
        createdAt:new Data()
    })

    
    return await rating.save()
}

async function getAllRating(productId) {
    
    return await Rating.find({product:productId})
}

module.exports={
    createRating, getAllRating
}
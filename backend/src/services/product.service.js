const { Error } = require("mongoose");
const Category = require("../modules/category.module");
const Product = require("../modules/product.model");


async function createProduct(reqData) {
    let topLevel=await Category.find({name:reqData.topLevelCategory})

    if(!topLevel){
        topLevel = new Category({
            name:reqData.topLevelCategory,
            level:1
        })
    }

    let secondLevel = await Category.find({
        name:reqData.secondLevelCategory,
        parentCategory:topLevel._id,
    })

    if(!secondLevel){
        topLevel = new Category({
            name:reqData.topLevelCategory,
        parentCategory:topLevel._id,
        level:2
        })
    
    }
    let thirdLevel = await Category.find({
        name:reqData.thirdLevelCategory,
        parentCategory:secondLevel._id,
    })

    if(!thirdLevel){
        thirdLevel = new Category({
            name:reqData.thirdLevelCategory,
        parentCategory:secondLevel._id,
        level:3
        })
    
    }
    const product = new Product({
        title:reqData.title,
        color:reqData.color,
        description:reqData.description,
        discountedPrice:reqData.discountedPrice,
        discountPresent:reqData.discountPresent,
        imageUrl:reqData.imageUrl,
        brand:reqData.brand,
        price:reqData.price,
        size:reqData.size,
        quantity:reqData.quantity,
        category:thirdLevel._id,
    })
    return await product.save()
}

async function deleteProduct(productId) {
    const product =await findProductById(productId)

    await Product.findByIdAndDelete(productId)
    return "product Successfully delete"
}

async function updateProduct(productId, reqData) {
    return await Product.findByIdAndUpdate(productId, reqData)

}
async function findProductById(id){
    const product= await Product.findById(id).populate("category").exec()
    if(!product){
        throw new Error("product not found with id: ", id)
    }
return product
}



async function getAllProducts(reqQuery) {
  let {
    
    
    color,
    sizes,
    minPrice,
    maxPrice,
    category,
    sort,
    stock,pageNumber,PageSize,
    
  } = reqQuery;
  PageSize=PageSize || 10

 let query = Product.find()
    .populate("category")
    if (category){
        const exitCategory = await Category.findOne({name:category})
        if(exitCategory){
            query=query.where('category').equals(exitCategory._id)
        }
        else{
            return {content:[],currentPage:1,totalPages:0}
        }
    }

    if(color){
        const colorSet = new Set(color.split(",").map(color=>color.trim().toLowerCase()))
        const colorRegex = colorSet.size>0?new RegExp([...colorSet].join("|"),"i"):null
        query=query.where("color").regex(colorRegex)

    }

      if (sizes) {
    const sizeSet = new Set(sizes)
    query.query.where("sizes.name").in([...sizeSet])
  }

  if(minPrice && maxPrice){
    query=await query.where('dicountedPrice').gte(minPrice).lte(maxPrice)
  }
  if(maxDiscount){
    query=await query.where('dicountedPresent').gte(minDiscount)
  }
  if(stock){
    if(stock=="in_stock"){
        query=(await query.where("quantity")).gt(0)
    }
    if(stock=="out_stock"){
        query=(await query.where("quantity")).gt(1)
    }
  }
  if(sort){
    const sortDirection=sort==="price_hight"?-1:1
    query=query.sort({discountedPrice:sortDirection})
  }
  const totalProducts=await Product.countDocuments(query)
  const skip=(pageNumber-1)*PageSize
  query=query.skip(skip).limit(PageSize)
  const products = await query.exec()
  const totalPages = Math.ceil(totalProducts/PageSize)
  return {content:products, currentPage:pageNumber,totalPages,}
}
async function createMultipleProduct(products) {
    for(let product of products){
        await createProduct(product)
    }
}


module.exports={
    createProduct,
    deleteProduct,
    updateProduct,
    getAllProducts,
    findProductById,
    createMultipleProduct
}
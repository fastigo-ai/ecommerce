const Cart = require("../modules/cart.module");
const CartItem = require('../modules/cartItems.module.js')
const Product = require('../modules/product.model.js')

async function createCart(user) {
  try {
    const cart = new cart({ user });
    const createdCart = await cart.save();
    return createdCart;
  } catch (error) {
    throw new Error(error.message);
  }
}
async function findUserCart(userId) {
  try {
    let cart = await Cart.findOne({user:user});
    let cartItems = await CartItem.find({cart:cart._id}).populate('porduct')
    cart.cartItems=cartItems
    let totalItem=0
    let totalPrice=0
    let totalDiscountedPrice=0
    for(let CartItem of cart.cartItems){
      totalPrice+=CartItem.totalPrice
      totalDiscountedPrice+=CartItem.discountedPrice 
      totalItem+=CartItem.quantity 
    }

    cart.totalPrice = totalPrice
    cart.totalItem = totalItem
    cart.discounte = totalPrice - totalDiscountedPrice

    return cart
  } catch (error) {
     throw new Error(error.message);
  }
}

async function addCartItem(userId,req) {
  try {
    const cart =await Cart.findOne({user:userId})
    const product =await Product.findById(req.productId)
    const isPresent= await CartItem.findOne({cart:cart._id,product:product._id,userId})
    if(!isPresent){
      const cartItem = new CartItem({
         cart: cart._id,
        product: product._id,
        quantity:1,
        price: product.price,
        size:req.size,
        discountedPrice:product.discountedPrice 
      })
      const createdCartItem=await cartItem.save();
      cart.cartItems.push(createdCartItem)
      await cart.save()
      return "item added cart"
    }
  } catch (error) {
    throw new Error(error.message);
  }
}
module.exports = { createCart,findUserCart, addCartItem };

const { populate, findByIdAndDelete } = require("../modules/cart.module");
const cartService = require("../services/cart.service.js");

async function createOrder(paruser, shippAddress) {
  let address;

  if (shippAddress._id) {
    let exitAddress = await Address.findById(shippAddress._id);
    address = exitAddress;
  } else {
    address = new Address(shippAddress);
    address.user = user;
    await address.save();

    user.addresses.push(address);
    await user.save();
  }
  const cart = await cartService.findUserCart(user._id);
  const orderItems = [];

  for (const item of cart.cartItems) {
    const orderItem = new orderItems({
      price: item.price,
      product: item.product,
      quantity: item.quantity,
      size: item.size,
      userId: item.userId,
      discountedPrice: item.discountedPrice,
    });
    const createOrderItem = await orderItem.save();
    orderItems.push(createOrderItem);
  }
  const createOrderItem = new Order({
    user,
    orderItems,
    shippAddress: address,
    totalPrice: cart.totalPrice,
    totalItem: cart.totalItem,
    totalDiscountedPrice: cart.totalDiscountedPrice,
    discounte: cart.discounte,
  });
  const savedOrder = await createOrder.save();
  return savedOrder;
}

async function placeOrder(orderId) {
  const order = await findOrderById(orderId);
  order.orderStatus = "PLACED";
  order.paymentDetails.status = "COMPLETED";
  return await order.save();
}
async function confirmedOrder(orderId) {
  const order = await findOrderById(orderId);
  order.orderStatus = "CONFIRM";

  return await order.save();
}
async function shipOrder(orderId) {
  const order = await findOrderById(orderId);
  order.orderStatus = "SHIPPED";

  return await order.save();
}
async function deliverOrder(orderId) {
  const order = await findOrderById(orderId);
  order.orderStatus = "DELIVEERED";

  return await order.save();
}
async function cancelledOrder(orderId) {
  const order = await findOrderById(orderId);
  order.orderStatus = "CANCEL";

  return await order.save();
}

async function findOrderById(orderId) {
  const order = await Order.findById(orderId)
    .populate("user")
    .populate("shippingAddress")
    .populate({ path: "orderItems", populate: { path: "product" } });
  return order;
}

async function userOrderHistory(userId) {
  try {
    const orders = await Order.find({ user: userId, orderStatus: "PLACED" })
      .populate({ path: "orderItems", populate: { path: "product" } })
      .lean();
    return orders;
  } catch (error) {
    throw new Error(error.messae);
  }
}

async function getAllOrders(params) {
  return Order.find()
    .populate({ path: "orderItems", populate: { path: "product" } })
    .lean();
}

async function deleteOrders(params) {
  const order = await findOrderById(orderId);
  await findByIdAndDelete(order._Id);
}

module.exports = {
  createOrder,
  placeOrder,
  confirmedOrder,
  shipOrder,
  deleteOrders,
  cancelledOrder,
  deliverOrder,
  findByIdAndDelete,
  userOrderHistory,
  getAllOrders,
};

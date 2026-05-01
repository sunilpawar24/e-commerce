const orderModel = require("../models/order.model");
const productModel = require("../models/product.model");


// create order
module.exports.CreateOrder = async ({ userId, items }) => {
  let totalAmount = 0;

  let orderItems = [];

  for (let item of items) {
    console.log(item);
    const productId = item.productId;
    const product = await productModel.findOne({ _id: productId });

    if (!product) throw new Error("Product Not Found");

    const itemsTotal = product.price * item.quantity;

    totalAmount += itemsTotal;

    orderItems.push({
      productId: product._id,
      quantity: item.quantity,
      price: product.price,
      total: itemsTotal,
    });
  }

  return await orderModel.create({
    userId,
    items: orderItems,
    totalbill: totalAmount,
  });
};

// get order history or show order
module.exports.GetOrder = async (userId) => {
  return await orderModel.find({ userId });
};

// Update order status
module.exports.UpdateOrderStatus = async ({ orderId, status }) => {
  return await orderModel.findByIdAndUpdate(orderId, { status }, { new: true });
};

// Cancel order
module.exports.CancelOrder = async (orderId) => {
  return await orderModel.findByIdAndUpdate(
    orderId,
    { status: "cancel" },
    { new: true }
  );
};

// Get all orders for admin
module.exports.GetAllOrders = async () => {
  return await orderModel.find().populate("userId", "username email");
};
const orderService = require("../services/order.service");

// create order
module.exports.CreateOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const { items } = req.body;

    const order = await orderService.CreateOrder({ userId, items });

    if (!order) {
      return res.status(404).json("Products not Found");
    }

    return res
      .status(200)
      .json({ message: "Order Created Successfully", order });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// get order deatils and show order stauts
module.exports.GetOrder = async (req, res) => {
  try {
    const userId = req.user.id;

    const orders = await orderService.GetOrder(userId);

    if (!orders || orders.length === 0)
      return res.status(404).json({ message: "Order Not Found !!" });

    return res
      .status(200)
      .json({ message: "Orders Fetched Successfully", orders });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// Cancel Order
module.exports.CancelOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await orderService.CancelOrder(id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    return res.status(200).json({ message: "Order cancelled successfully", order });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// Get All Orders (Admin)
module.exports.GetAllOrders = async (req, res) => {
  try {
    const orders = await orderService.GetAllOrders();
    return res.status(200).json({ message: "All orders fetched", orders });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// Update Order Status (Admin)
module.exports.UpdateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const order = await orderService.UpdateOrderStatus({ orderId: id, status });
    if (!order) return res.status(404).json({ message: "Order not found" });
    return res.status(200).json({ message: "Order status updated", order });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

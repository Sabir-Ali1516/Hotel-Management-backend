import Order from "../model/order.model.js";

export const confirmPayment = async (req, res) => {

  const event = req.body;

  if (event.type === "checkout.session.completed") {

    const session = event.data.object;

    const orderId = session.metadata.orderId;

    await Order.findByIdAndUpdate(orderId, {
      paymentStatus: "Paid",
      orderStatus: "Confirmed"
    });

  }

  res.json({ received: true });

};
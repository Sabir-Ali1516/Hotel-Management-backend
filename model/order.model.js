import mongoose from "mongoose"

const customerModel = mongoose.Schema(
    {
        name: String,
        email: String,
        address: String
    }
)
const productModel = mongoose.Schema(
    {
        productID: Number,
        name: String,
        price: Number,
        qty: Number
    }
)
const orderModel = mongoose.Schema(
    {
        customer: customerModel,
        items: [productModel],
        total: Number,
        status: {
            type: String,
            default: "Pending"
        },
         
        paymentstatus: {
            type: String,
            default: "Pending"
        },

        paymentmethod: {
            type: String,
            default: "Card"
        },

         paymentIntentId: String
    },
    {
        timestamps: true
    }
)
export default mongoose.model('order', orderModel)
import orderModel from '../model/order.model.js'
import Stripe from 'stripe'
import dotenv from 'dotenv';

// Initialize dotenv to access variables
dotenv.config();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

const addOrder = async (req, res) => {

    const { customer, items, total, paymentmethod } = req.body

    const newOrder = new orderModel(
        {
            customer: customer,
            items: items,
            total: total,
            paymentmethod: paymentmethod
        }
    )

    await newOrder.save().then(() => {

         console.log("Your Order has been placed")
       
    }).catch((err) => {
       
        console.log("error due to",err)
    })
     // if (paymentmethod == "Card") {
        try {
            //--------------------stripe start----------------
            const session = await stripe.checkout.sessions.create({

                payment_method_types: ["card"],

                line_items: items.map((item) => {

                    const price = Number(item.buyPrice);
                    const quantity = Number(item.qty);

                    return {
                        price_data: {
                            currency: "usd",
                            product_data: {
                                name: item.name || "Product"
                            },
                            unit_amount: Math.round(price * 100)
                        },
                        quantity: quantity
                    };

                }),

                mode: "payment",

                success_url: `http://localhost:3000/order-success/${newOrder._id}`,

                cancel_url: `http://localhost:3000/myaccount`,

                metadata: {
                    orderId: newOrder._id.toString()
                }

            });

            res.json({ url: session.url });
            //--------------------stripe end------------------
        }
        catch (err) {
            console.log("error due to", err)
        }
   // }
    

  

}

export { addOrder }
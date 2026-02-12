// // server.js
// const express = require("express");
// const Stripe = require("stripe");
// const cors = require("cors");
// require("dotenv").config();


// const app = express();
// app.use(express.json());
// app.use(cors());

// const stripe = Stripe(process.env.SECRET_KEY); 

// app.post("/create-payment-intent", async (req, res) => {
//   const { amount } = req.body;

//   try {
//     const paymentIntent = await stripe.paymentIntents.create({
//       amount: amount, 
//       currency: "usd",
//     });

//     res.send({
//       clientSecret: paymentIntent.client_secret,
//     });
//   } catch (error) {
//     res.status(500).send({ error: error.message });
//   }
// });


// app.listen(5000, () => console.log("Server running on port 5000"));


const express = require('express');
const cors = require('cors');
require('dotenv').config();
const stripe = require('stripe')(process.env.SECRET_KEY);

const app = express();

// Middleware
app.use(cors({
    origin: "*",
    credentials: true
}));

app.use(express.json());

// Create Payment Intent
app.post('/create-payment-intent', async (req, res) => {
  try {
    const { amount } = req.body;

    // Create a PaymentIntent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount, // Amount in cents
      currency: 'usd',
      automatic_payment_methods: {
        enabled: true,
      },
    });

    res.status(200).json({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    console.error('Error creating payment intent:', error);
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
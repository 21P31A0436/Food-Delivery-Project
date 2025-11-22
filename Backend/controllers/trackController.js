import ordermodel from "../models/orderModel.js";
import usermodel from "../models/userModel.js";
import jwt from "jsonwebtoken";
// import Stripe from "stripe"
const placeorder = async(req,res)=>{

    try {
        const token = req.headers.token || req.headers.authorization;
        if(!token) return res.status(401).json({success:false, message:"Unauthorized"});
        // Decode token to get userId
        const decoded = jwt.verify(token.replace("Bearer ", ""), process.env.JWT_SECRET);
        const userId = decoded.id; // depends on your JWT payload
        const { items, amount, address } = req.body;

        if (!items || items.length === 0)
          return res.status(400).json({ success: false, message: "No items in order" });
        const neworder = ordermodel({
            userId,
            // userId:req.body.userId,
            items:req.body.items,
            amount:req.body.amount,
            address:req.body.address,
            status: "placed",
            timeline: [{ status: "placed" ,timestamp: new Date()}],
        })
        await neworder.save();

        await usermodel.findByIdAndUpdate(req.body.userId,{cartData:{}});
        // return res.status(201).json({
        //     success:true,
        //     message:"Order placed"
        // });

        const line_items = req.body.items.map((item)=>({
            price_data:{
                currency:"inr",
                produt_data:{
                    name:item.name
                },
                unit_amount:item.price*100*80,
            },
            quantity:item.quantity,
        }))
        line_items.push({
            price_data:{
                currency:"inr",
                produt_data:{
                    name:"Delivary charges"
                },
                unit_amount:2*100*80
            },
            quantity:1
        })


        // const session = await Stripe.checkout.sessions.create({
        //     line_items:line_items,
        //     mode:'payment',
        //     success_url:`http://localhost:5173/verify?sucess=true&orderId=${newOrder._id}`
        // })
        return res.status(201).json({
          success: true,
          message: "Order placed successfully!",
          orderId: neworder._id,
        })
    } 
    catch (error) {
        console.log(error)
        res.json({
            success:false,
            message:"error"
        })
        
    }

}


//users orders for frontend
const userOrders = async(req,res)=>{

    try {
        const token = req.headers.token;
        if (!token) return res.status(401).json({ success: false, message: "Unauthorized" });

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const userId = decoded.id;
        const orders = await ordermodel.find({userId});

        res.json({
            success:true,
            data:orders
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success:false,
            message:"error"
        })
        
    }
}


const listOrders = async(req,res) =>{

    try {
        const orders = await ordermodel.find({}).lean();
        res.json({
            success:true,
            data:orders
        })
        
    } catch (error) {

        console.log(error)
        res.status(500).json({
            success:false,
            message:"error"
        })
        
    }

}

const updateOrder = async (req, res) => {
  try {
    const token = req.headers.token;
    if (!token)
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Optional: If you want only admin to update
    // if (decoded.role !== "ADMIN") {
    //   return res.status(403).json({ success: false, message: "Forbidden" });
    // }
    const { status } = req.body;
    const orderId = req.params.id;
    const updatedOrder = await ordermodel.findByIdAndUpdate(
      orderId,
      {
        status,
        $push: { timeline: { status, timestamp: new Date() } }
      },
      { new: true }
    );

    if (!updatedOrder) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    return res.json({
      success: true,
      message: "Order updated successfully",
      data: updatedOrder,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: "Error updating order",
    });
  }
};

const getSingleOrder = async (req, res) => {
  try {
    const token = req.headers.token;
    if (!token) return res.status(401).json({ success: false, message: "Unauthorized" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;

    const order = await ordermodel.findOne({ _id: req.params.id, userId });

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    return res.json({ success: true, data: order });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ success: false, message: "Error fetching order" });
  }
};



export  { placeorder, userOrders, listOrders, updateOrder, getSingleOrder }


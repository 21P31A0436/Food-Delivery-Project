import express from "express";
// // import { placeorder } from "../controllers/orderController.js";
import  { getSingleOrder, listOrders, placeorder, updateOrder, userOrders }  from "../controllers/trackController.js";
import authmiddleware from "../Middlewares/Auth.js";
const orderRouter = express.Router()

orderRouter.post('/place',authmiddleware,placeorder);
orderRouter.post('/userorders', authmiddleware,userOrders);

orderRouter.get('/list', listOrders);
orderRouter.put('/update/:id', authmiddleware,updateOrder);
orderRouter.get("/order/:id", authmiddleware, getSingleOrder);
export default  orderRouter ;
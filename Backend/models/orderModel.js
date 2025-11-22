import e from "cors";
import mongoose from "mongoose";


const orderSchema = new mongoose.Schema({
    userId:{
        // type:String,
        type: mongoose.Schema.Types.ObjectId,
        ref:"users",
        required:true
    },
    items:{
        type:Array,
        required:true
    },
    amount:{
        type:Number,
        required:true
    },
    address:{
        type:Object,
        required:true
    },
    status:{
        type:String,
        // enum:["food processing","out for delivery","delivered"],
        enum:["placed","confirmed","preparing","out_for_delivery","delivered"],
        default:"placed"
    },

    timeline:[
        {
            status: String,
            timestamp: { 
                type: Date, 
                default: Date.now 
            }
        }
    ],


    date:{
        type:Date,
        default:Date.now()
    },
    payment:{
        type:Boolean,
        default:false
    }
})


const ordermodel = mongoose.models.order || mongoose.model("orders",orderSchema);

export default ordermodel;
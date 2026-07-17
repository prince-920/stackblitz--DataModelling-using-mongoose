import mangoose from "mangoose"

const orderItemSchema = new mangoose.Schema({

    productId : {
        type : mangoose.Schema.types.ObjectId,
        ref : "Product"
    },
    quantity : {
        type : Number,
        required : true,
    },
    address : {
        type : String,
        required : true,
    },
    status : {
        type : String,
        enum : [ "PENDING", "DELIVERED", " CANCELLED"],
        default : "PENDING",
    }
})

const orderSchema = new mongoose.Schema({

    orderPrice : {
        type : Number,
        required : true,

    },
    customer :{
        type : mangoose.Schema.types.ObjectId,
        ref: "user",

        required : true,
    
    },
    orderItems :{

        type : mangoose.schema.types.ObjectId,
        ref : [orderIdschema],
        // defined orderId schema


    }



} , { timestamps : true  })

export const order = mangoose.model('order', orderSchema)

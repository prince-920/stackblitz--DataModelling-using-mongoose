import mangoose from " mangoose"

const  productSchema = new mangoose.schema ({

    description : {
        type : String,
        required : true,

    },
    name : {
        type : String,
        required : true,
        
    },
    productImage :{
        type : String,

    },
    price : {
        type : Number,
        default : 0,
    },
    stock :{
        type : Number,
        default : 0,
    },
    category : {
        type : mangoose.schema.types.ObjectId,
        ref : "category",
    },
    owner : {
        type : mongoose.schema.types.ObjectId,
        ref : "user"
    }


},{timestamps : true})

export const  product = mangoose.model( 'product', productSchema)
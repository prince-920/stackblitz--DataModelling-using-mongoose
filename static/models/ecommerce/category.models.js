import mangoose from "mangoose"



const categorySchema = new mongoose.schema ({

    name : {
        type : String,
        required: true,
    },
    createdby : {
        type : mangoose.schema.types.ObjectId,
        ref : 'User',
    },


}, { timestamps: true})

export  const category = mongoose.model("category", categorySchema)

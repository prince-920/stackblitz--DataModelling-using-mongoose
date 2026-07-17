import mangoose from " mangoose"

const patientSchema = new mangoose.schema({

    name : {
        type : String, 
        required : true,
    },
    address : {
        type : string , 

    },
    age : {
        type : Number,
        required : true,
    },
    bloodgroup :{
        type : string , 
        required : true ,
    },
    diagonisedWith : {
        type : string, 
        required : true,
    },
    gender :{
        type : string,
        enum : [ "M", "F", "O"],
        required : true ,
    },
    admittedIn : {
        type : mangoose.schema.types.ObjectId,
        ref : "hospital",
    },


}, { timestamps : true})

export const patient = mangoose.model("patient", patientSchema)
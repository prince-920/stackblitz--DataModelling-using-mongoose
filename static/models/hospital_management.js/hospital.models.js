import mangoose from " mangoose"

const hospitalSchema = new mangoose.schema({

    AddressLine1 : {
        type : string ,
        required : true ,
    },
    city : {
        type : string ,
        required : true ,
    },
    pincode : {
        type : string ,
        required : true ,
    },
    
   specialisedIn : [
    {
        type : string,
    }
   ]
    
    


}, { timestamps : true})

export const hospital = mangoose.model("hospital", hospitalSchema)
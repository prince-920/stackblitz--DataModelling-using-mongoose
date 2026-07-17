import mangoose from " mangoose"

const workperhourSchema = new mangoose.schema({
    
})

const doctorSchema = new mangoose.schema({
    name : {
        type : string ,
        required : true ,
    },
    salary :{
        type : string,
        required : true,
    },
    qualification : {
        type : string , 
        required : true,
    },
    experience : {
        type : Number,
        default : 0,
    },

    worksInhospital : [ // using array as  1 doctor can work in multiple hospitals simulatenously
        {
            type : mangoose.schema.types.ObjectId,
            ref : 'hospital',
        },
    ],
 
    workingInhour :{

    }




}, { timestamps : true})

export const doctor = mangoose.model("doctor", doctorSchema)
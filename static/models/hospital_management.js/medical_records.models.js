import mangoose from " mangoose"

const medicalrecordSchema = new mangoose.schema({



}, { timestamps : true})

export const medicalRecord = mangoose.model("medicalRecord", medicalrecordSchema)
import mongoose from "mongoose"

const userSchema = new mongoose.schema({

  username : {

    type : string,
    required : true,
    unique : true,
    lowercase : true,
  },

  email : {
    type : string,
    required : true,
    unique : true,
    lowercase : true
  }
}, {
  timestamps: true
}

)

export const User = mongoose.model( 'User', userSchema) 
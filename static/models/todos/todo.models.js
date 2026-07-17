import mongoose from "mongoose"

const todoSchema = new mongoose.Schema({
  content: {
    type : String ,
    required : true
  },
  complete : {
    type : Boolean,
    required : true,
  },
  
  createdBy:{
    /// who has created this todo ,as there are so many users
    type : mongoose .Schema.Types.ObjectId,
    ref : " User"
  }, 

  subTodos : [
{
  type : mongoose.Schema.Types.ObjectId,
  ref : 'SubTodo',
},



  ]
  
  
  
   
}, { timestamp : true})

export const Todo = mongoose.model( 'Todo', todoSchema);

   
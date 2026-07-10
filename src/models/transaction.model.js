const mongoose=require("mongoose")


const transactionSchema=new mongoose.Schema({
    fromAccount:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"account",
    required:[true,"Transaction must be assocaiated from a account"],
    index:true
},
toAccount:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"account",
    required:[true,"Transaction must be assocaiated from a account"],
    index:true
},
transactionstatus:{
    type:String,
    enum:{
        values:["PENDING","COMPLETE","FAILED","ROLLBACK"],
        message:"Status must be either PENDING "
    },
    default:"PENDING"
},
amount:{
    type:Number,
    required:[true,"Amount is required for creating a transaction"],
    min:[0,"Amount must be greater than 0"]
},
idempotencyKey:{
    type:String,
    required:[true,"Idempotency key is required for creating a transaction"],
    index:true,
    unique:true
}
},
{
    timestamps:true
})


const transactionModel=mongoose.model("transaction",transactionSchema)

module.exports=transactionModel
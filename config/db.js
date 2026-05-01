import mongoose from "mongoose";

const connectDB=async(req,res)=>{
    try
    {
      
        await mongoose.connect('mongodb://localhost:27017/AptechDB3').then(()=>{
            console.log("database connected")
        }).catch((err)=>{
            console.log("error due to",err)
        })

    }
    catch(error)
    {
        console.log("error due to",error)
        process.exit(1)
    }
}

export default connectDB
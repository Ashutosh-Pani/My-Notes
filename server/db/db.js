import mongoose from 'mongoose'

const connectToMongoDB = async () =>{
   try {
      await mongoose.connect('mongodb+srv://ashutoshpani1111:ABC123abc@cluster0.diqltjg.mongodb.net/noteApp');
      console.log("Connected to MongoDB");
    } catch (error) {
      console.error("MongoDB connection error:", error);
    }
}

export default connectToMongoDB
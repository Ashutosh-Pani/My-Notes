import mongoose from 'mongoose'

async function main() {
  try {
    await mongoose.connect('mongodb+srv://ashutoshpani1111:ABC123abc@cluster0.diqltjg.mongodb.net/noteApp');
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("MongoDB connection error:", error);
  }
}
const UserSchema = new mongoose.Schema({
    name : {type : String, required : true},
    email :{ type: String , required : true , unique: true},
    password: {type: String, required : true}

})
main();

const User = mongoose.model("User", UserSchema);

export default User;
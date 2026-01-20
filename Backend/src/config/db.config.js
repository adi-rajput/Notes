import mongoose from "mongoose";

const MONGO_URI = "mongodb://localhost:27017/notes";

const connectDB = async()=>{
    try {
        await mongoose.connect(MONGO_URI);
        console.log("database connected");
    } catch (error) {
        console.log(error);
    }
}

export default connectDB
import mongoose from "mongoose";
process.loadEnvFile()

const connectDB = async () => {
    try {
        const connectionString = process.env.MONGODB_URI
        const conn = await mongoose.connect(connectionString);
        if(conn) {
            console.log("Connected to Cluster Successfullyy");
        }else {
            throw new Error("Error in connecting to cluster");
        }
    }catch (err) {
        console.log("Error : " + err.message);
    }
}

export default connectDB;
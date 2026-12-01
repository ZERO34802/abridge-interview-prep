import mongoose from "mongoose";
process.loadEnvFile();

async function connectDB() {
    try {
        const MONGO_DB_URI = process.env.MONGO_URI;
        if(!MONGO_DB_URI) {
            throw new Error("MONGO CONNECTION STRING NOT SET");
        }
        const conn = await mongoose.connect(MONGO_DB_URI);
        if(!conn) {
            throw new Error("Error in connecting to Cluster");
        }
        console.log("Connected to Cluster");
    }catch(err) {
        throw new Error(err.message);
    }
}

export default connectDB;
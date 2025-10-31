import { log } from 'node:console';
import { db } from '../../config';
import Mongoose from 'mongoose';

const connectDB = async () => {
    try{
        log("Connecting to database...");
        log("Database URL:", db.url);
        const conn = await Mongoose.connect(db.url);
        console.log(`MongoDB Connected: ${conn.connection.host}`);

    } catch(err){
        console.error("Database connection error:", err);
        process.exit(1);
    }
}

export default connectDB;


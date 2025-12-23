import mongoose from "mongoose";

export async function connectDB() {
  const mongoURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/smarthealth";
  mongoose.set("strictQuery", true);
  await mongoose.connect(mongoURI, {
    autoIndex: true
  });
  return mongoose.connection;
}



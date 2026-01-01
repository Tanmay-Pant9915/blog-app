import mongoose from "mongoose";

export const ConnnectDB = async()=>{
    try {
    if (mongoose.connections[0].readyState) {
      return;
    }

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("DB Connected");
  } catch (error) {
    console.error("DB Connection Error:", error);
  }
}
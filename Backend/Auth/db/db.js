import mongoose from "mongoose";

const URL="mongodb://127.0.0.1:27017/expeno";

mongoose.connect(URL);
const db=mongoose.connection;
db.on("connected",()=>console.log("Connected to DB"));
db.on("disconnected",()=>console.log("Disconnected from DB"));
db.on("error",(err)=>console.log("Error connecting to DB",err));

export default db;
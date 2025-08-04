import mongoose from "mongoose"

const URL="mongodb://localhost:27017/Analytics";

mongoose.connect(URL);

const db=mongoose.connection;

db.on("connected",()=>{
    console.log("Db connected");

})
db.on("disconnected",()=>{
    console.log("Disconnected");
})
db.on("error",(err)=>{
    console.log(err);
})
export default db;
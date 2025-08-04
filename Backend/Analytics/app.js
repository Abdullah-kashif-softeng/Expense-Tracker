import express from "express"
const app=express();
import db from "./db/analytics.db.js"
import analyticsRoute from "./routes/analytics.routes.js"
import cors from "cors"
import cookieParser from "cookie-parser";


app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:5173', // Your frontend URL
  credentials:true,
  methods: ['GET', 'POST', 'PUT', 'DELETE']
}));
app.use("/api",analyticsRoute);

export default app;
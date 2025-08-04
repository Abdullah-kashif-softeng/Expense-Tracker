import express from 'express';
import cors from 'cors';
import db from "./db/db.js"
import authroute from "./routes/auth.routes.js"
import cookieParser from 'cookie-parser';
const app=express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:5173', // Your frontend URL
  credentials:true,
  methods: ['GET', 'POST', 'PUT', 'DELETE']
}));
app.use("/auth",authroute);

export default app;
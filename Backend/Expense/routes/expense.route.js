import mongoose from "mongoose";
import express from "express"

import Auth from "../../../Backend/Auth/middleware/auth.middleware.js";

import { addExpense, deleteexpense, getExpenses, getMyExpense } from "../controllers/expense.controllers.js";
const router=express.Router();

router.post("/addexpense",Auth,addExpense);
router.get("/getexpenses",Auth,getExpenses);
router.get("/getmyexpense",Auth,getMyExpense);
router.delete('/deleteexpense/:id',Auth,deleteexpense);

export default router;
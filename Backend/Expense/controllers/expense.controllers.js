import mongoose from "mongoose";
import moment from "moment";
import Expense from "../models/expense.model.js";
export const addExpense=async(req,res)=>{
try{
    const expense=req.body;
    const userId=req.user.id;
    const data=await Expense.create({...expense,userId:userId});
    res.status(201).json({msg:"Expense created",data});

}catch(err){
console.log(err);
res.status(500).json({msg:"Error in server"});
}
}
export const getExpenses=async(req,res)=>{
    try{
   const data=await Expense.find({});
res.status(201).json({
    msg:"Expenses are",data
});
    }catch(err){
   console.log(err);
   res.status(500).json({
    msg:"Internel server error"
   })
    }
}
export const getMyExpense=async(req,res)=>{
    try{
  const userId=req.user.id;
  const data=await Expense.find({userId:userId});
  if(!data){
  return  res.status(404).json({msg:"user does not exist"});

  }
  res.status(201).json({msg:"user is",data});
    }catch(err){
  console.log(err);
  res.status(500).json({msg:"Error is",err});
    }
}
export const getCategoryBreakdown = async (req, res) => {
  try {
    const userId = req.user.id;
    const { type = 'expense', month } = req.query;

    if (!month) {
      return res.status(400).json({ msg: "month is required (YYYY-MM)" });
    }

    const startDate = moment(month, "YYYY-MM").startOf("month").toDate();
    const endDate = moment(month, "YYYY-MM").endOf("month").toDate();

    const result = await Expense.aggregate([
      {
        $match: {
          userId,
          type,
          date: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" }
        }
      },
      { $sort: { total: -1 } }
    ]);

    const labels = result.map(r => r._id);
    const data = result.map(r => r.total);
    const totalAmount = data.reduce((a, b) => a + b, 0);
    const percentages = data.map(val =>
      totalAmount > 0 ? Number(((val / totalAmount) * 100).toFixed(2)) : 0
    );

    res.json({ labels, data, percentages });

  } catch (err) {
    console.error("Category Breakdown Error:", err);
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};




export const updateexpense=  async (req, res) => {
  try {
    const updated = await Expense.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ msg: 'Expense updated', data: updated });
  } catch (err) {
    res.status(500).json({ msg: 'Update failed' });
  }
};


export const deleteexpense=  async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.status(200).json({ msg: 'Expense deleted' });
  } catch (err) {
    res.status(500).json({ msg: 'Deletion failed' });
  }
};

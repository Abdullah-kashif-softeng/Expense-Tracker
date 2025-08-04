import mongoose from "mongoose";

const expenseScehma=new mongoose.Schema({
     userId: {
    type: String,
    index: true 
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  type: {
    type: String,
    required: true,
    enum: ['expense', 'income'],
    default: 'expense'
  },
  category: {
    type: String,
    required: true,
    enum: [
      // Expanded categories for income/expense tracking
      'Food', 'Transport', 'Health', 'Shopping',
      'Bills', 'Education', 'Entertainment', 'Others',
      // Income categories
      'Salary', 'Freelance', 'Investment', 'Gift'
    ],
    index: true  // Faster category-based aggregations
  },
  description: {
    type: String,
    default: ''
  },
  date: {
    type: Date,
    required: true,
    index: true  // Critical for time-based charts
  },
  paymentMethod: {
    type: String,
    enum: ['Cash', 'Credit Card', 'Debit Card', 'Bank Transfer', 'Other'],
    required: true
  },
  recurring: {
    isRecurring: { type: Boolean, default: false },
    frequency: { 
      type: String,
      enum: ['daily', 'weekly', 'monthly', 'yearly']
    }
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }


})
const Expense=mongoose.model("Expense",expenseScehma);
export default Expense;
import mongoose from "mongoose";

const analytyicsScehma=new mongoose.Schema({
    userId: {
    type: String,
    required: true,
    index: true
  },
  // Current Snapshot (Updated Daily)
  currentBalance: {
    type: Number,
    default: 0
  },
  netWorth: {
    type: Number,
    default: 0
  },
  // Weekly/Monthly Trends
  weeklySummary: {
    income: Number,
    expenses: Number,
    startDate: Date,
    endDate: Date
  },
  monthlyTrends: [{
    month: String, // Format: "Jan-2023"
    income: Number,
    expenses: Number,
    savings: Number,
    categories: [{
      name: String,
      amount: Number,
      percentage: Number
    }]
  }],
  // Card/Account Overview
  paymentMethods: [{
    lastFour: String, // "5689"
    type: String, // "VISA", "Mastercard"
    balance: Number
  }],
  // Pre-formatted Chart Data
  chartData: {
    weeklyFlow: {
      labels: [String], // ["Mon", "Tue", ...]
      income: [Number],
      expenses: [Number]
    },
    categoryDistribution: {
      labels: [String], // ["Food", "Transport", ...]
      data: [Number],
      percentages: [Number]
    }
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
},{ timestamps: true });

const Analytics=mongoose.model("analytics",analytyicsScehma);
export default Analytics;
import Analytics from "../models/analytics.model.js";
import mongoose from "mongoose";
import axios from "axios"
export const recalculate= async (req, res) => {
  try {
    const userId = req.user.id;
    const cookie = req.headers.cookie;

    // Fetch all expenses of the user
    const response = await axios.get(`http://localhost:3001/api/getmyexpense`, {
      headers: {
       Cookie:cookie
      }
    });
    const expenses = response.data.data || [];

    let totalIncome = 0, totalExpense = 0;
    const categoryMap = new Map();
    const weeklyLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const incomeByDay = new Array(7).fill(0);
    const expenseByDay = new Array(7).fill(0);
    const monthMap = new Map();

    const recentTransactions = expenses
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5)
      .map(exp => ({
        title: exp.title,
        amount: exp.amount,
        type: exp.type,
        date: exp.date,
        category: exp.category
      }));

    for (const exp of expenses) {
      const amount = exp.amount;
      const date = new Date(exp.date);
      const day = date.getDay();
      const monthKey = `${date.toLocaleString('default', { month: 'short' })}-${date.getFullYear()}`;

      if (exp.type === 'income') {
        totalIncome += amount;
        incomeByDay[day] += amount;
      } else {
        totalExpense += amount;
        expenseByDay[day] += amount;
      }

      const cat = exp.category;
      categoryMap.set(cat, (categoryMap.get(cat) || 0) + amount);

      if (!monthMap.has(monthKey)) {
        monthMap.set(monthKey, { income: 0, expenses: 0 });
      }
      const monthData = monthMap.get(monthKey);
      if (exp.type === 'income') monthData.income += amount;
      else monthData.expenses += amount;
    }

    const categoryLabels = Array.from(categoryMap.keys());
    const categoryData = Array.from(categoryMap.values());
    const totalCat = categoryData.reduce((a, b) => a + b, 0);
    const categoryPercentages = categoryData.map(val => ((val / totalCat) * 100).toFixed(2));
const weeklyExpense = expenseByDay.reduce((sum, val) => sum + val, 0);
    const monthlyTrends = Array.from(monthMap.entries()).map(([month, { income, expenses }]) => ({
      month,
      income,
      expenses,
      savings: income - expenses,
      categories: []
    }));

    const updated = await Analytics.findOneAndUpdate(
      { userId },
      {
        currentBalance: totalIncome - totalExpense,
        netWorth: totalIncome - totalExpense,
        weeklySummary: {
          income: totalIncome,
          expenses: totalExpense,
          startDate: new Date(),
          endDate: new Date()
        },
        monthlyTrends,
        chartData: {
          weeklyFlow: {
            labels: weeklyLabels,
            income: incomeByDay,
            expenses: expenseByDay
          },
          categoryDistribution: {
            labels: categoryLabels,
            data: categoryData,
            percentages: categoryPercentages
          }
        },
        recentTransactions,
        lastUpdated: new Date()
      },
      { upsert: true, new: true }
    );

    res.status(200).json({ msg: 'Analytics recalculated',data: {
    currentBalance: updated.currentBalance,
    netWorth: updated.netWorth,
    totalIncome,
    totalExpense,
    incomeByDay,
    expenseByDay,
    weeklyExpense,
    categoryBreakdown: categoryLabels.map((label, i) => ({
      category: label,
      amount: categoryData[i],
      percentage: categoryPercentages[i]
    })),
    monthlyTrends,
    recentTransactions,
    lastUpdated: updated.lastUpdated
  } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Analytics recalculation failed' });
  }
};
export const dashboard=async (req, res) => {
  try {
    const userId = req.user.id;
    const analytics = await Analytics.findOne({ userId });
    if (!analytics) return res.status(404).json({ msg: 'Analytics not found' });

    res.status(200).json({
      currentBalance: analytics.currentBalance,
      netWorth: analytics.netWorth,
      weeklySummary: analytics.weeklySummary,
      monthlyTrends: analytics.monthlyTrends,
      chartData: analytics.chartData,
      paymentMethods: analytics.paymentMethods,
      recentTransactions: analytics.recentTransactions
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Failed to load dashboard data' });
  }
};

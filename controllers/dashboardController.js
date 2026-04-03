const mongoose = require('mongoose');
const Record = require('../models/Record');

// ✅ SUMMARY API
exports.getSummary = async (req, res) => {
  try {
    const records = await Record.find({ user: req.user.id });

    let income = 0;
    let expense = 0;

    records.forEach(r => {
      if (r.type === 'INCOME') income += r.amount;
      else expense += r.amount;
    });

    res.json({
      totalIncome: income,
      totalExpense: expense,
      netBalance: income - expense
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.getCategoryWise = async (req, res) => {
  try {
    const data = await Record.aggregate([
      {
        $match: {
          user: new mongoose.Types.ObjectId(req.user.id) // ✅ FIX
        }
      },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" }
        }
      }
    ]);

    res.json(data);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.getMonthlyTrends = async (req, res) => {
  try {
    const data = await Record.aggregate([
      {
        $match: {
          user: new mongoose.Types.ObjectId(req.user.id) // ✅ FIX
        }
      },
      {
        $group: {
          _id: { $month: "$date" },
          total: { $sum: "$amount" }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    res.json(data);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
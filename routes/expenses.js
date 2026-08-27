const express = require('express');
const router = express.Router();

const Expense = require('../models/Expense');
const authMiddleware = require('../middleware/authMiddleware');

// CREATE EXPENSE
router.post('/', authMiddleware, async (req, res) => {
  try {
    const {
      title,
      amount,
      category,
      date,
      description
    } = req.body;

    const expense = await Expense.create({
      user: req.user.id,
      title,
      amount,
      category,
      date,
      description
    });

    res.status(201).json({
      message: 'Expense created',
      expense
    });

  } catch (err) {
    res.status(400).json({
      error: err.message
    });
  }
});


// GET ALL USER EXPENSES
router.get('/', authMiddleware, async (req, res) => {
  try {
    const expenses = await Expense.find({
      user: req.user.id
    }).sort({ date: -1 });

    res.json(expenses);

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});


// GET ONE EXPENSE
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!expense) {
      return res.status(404).json({
        error: 'Expense not found'
      });
    }

    res.json(expense);

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});


// UPDATE EXPENSE
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const expense = await Expense.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id
      },
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!expense) {
      return res.status(404).json({
        error: 'Expense not found'
      });
    }

    res.json({
      message: 'Expense updated',
      expense
    });

  } catch (err) {
    res.status(400).json({
      error: err.message
    });
  }
});


// DELETE EXPENSE
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!expense) {
      return res.status(404).json({
        error: 'Expense not found'
      });
    }

    res.json({
      message: 'Expense deleted'
    });

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});


module.exports = router;
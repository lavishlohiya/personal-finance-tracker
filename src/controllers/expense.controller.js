const pool = require("../config/db");
const jwt = require("jsonwebtoken");
const { all } = require("../routes/expense.routes");

async function createExpense(req, res) {
  try {
    const userId = req.user.id;

    const { title, category, description, amount } = req.body;

    const categoryResult = await pool.query(
      "SELECT id FROM categories WHERE name = $1",
      [category],
    );

    if (categoryResult.rows.length === 0) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    const categoryId = categoryResult.rows[0].id;

    await pool.query(
      `INSERT INTO expenses
       (user_id, category_id, title, description, amount)
       VALUES ($1, $2, $3, $4, $5)`,
      [userId, categoryId, title, description, amount],
    );

    res.status(201).json({
      message: "Expense created successfully",
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Server Error",
    });
  }
}

async function getExpense(req, res) {
  try {
    const userId = req.user.id;

    const page  = Math.max(1, Number(req.query.page) || 1); //For pagination /expense?page=1&limit=10
    const limit = Number(req.query.limit) || 10;

    const offSet = (page - 1) * limit;

    const sortBy = req.query.sortBy; //For sorting /expense?sortBy=amount&order=asc
    const order = req.query.order;
    
    const allowedFields = ["amount", "title", "created_at"];
    const validSortBy = allowedFields.includes(sortBy)
      ? sortBy
      : "created_at";

    const validOrder = order === "asc" ? "ASC" : "DESC";

    const result = await pool.query(
      `SELECT
        e.title,
        c.name AS category,
        e.amount,
        e.description,
        e.expense_date AS date
       FROM expenses e
       JOIN categories c
       ON e.category_id = c.id
       WHERE e.user_id = $1
       ORDER BY ${validSortBy} ${validOrder}
       LIMIT $2
       OFFSET $3`,
       [userId, limit, offSet],
    );

    if (result.rows.length == 0) {
      return res.status(404).json({
        expenses: []
      });
    }

    res.status(200).json({
      page: page,
      limit: limit,
      expenses: result.rows,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Server Error",
    });
  }
}

async function totalExpense(req, res) {

  try {
    
    const userId = req.user.id;

    const result = await pool.query(
      `SELECT SUM(amount) AS total_amount
      FROM expenses
      WHERE user_id = $1`,
      [userId]
    )

    res.status(200).json({
      totalExpense: result.rows[0].total_amount
    });

  } catch (err) {
      console.error(err);
    return res.status(500).json({
        message: "Server Error"
      })
  }
}

async function categoryTotalExpense(req, res) {
  
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `SELECT c.name,
      SUM(e.amount) AS total_amount
      FROM expenses e
      JOIN categories c
      ON e.category_id = c.id
      WHERE e.user_id = $1
      GROUP BY c.name`,
      [userId]
    );

    res.status(200).json({
      category_expenses: result.rows
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Server Error"
    })
  }
}

async function categoryExpense(req, res) {

  try {
    const userId = req.user.id;

    const { category } = req.body;

    const catId = await pool.query(
      `SELECT id
      FROM categories
      WHERE name = $1`,
      [category]
    );

    if (catId.rows.length == 0) {
      return res.status(404).json({
        message: "Invalid category"
      });
    }

    const result = await pool.query(
      `SELECT e.id AS expense_id,
      e.amount AS category_expense,
      e.title AS spend_on
      FROM expenses e
      JOIN categories c
      ON e.category_id = c.id
      WHERE e.user_id = $1
      AND e.category_id = $2`,
      [userId, catId.rows[0].id]
    );

    res.status(200).json({
      category_expenses: result.rows
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Server Error"
    });

  }
}

async function deleteExpense(req, res) {

  try {
    const userId = req.user.id;

    const expenseId = req.params.id;

    const result = await pool.query(
      `DELETE FROM expenses 
      WHERE user_id = $1
      AND id = $2`,
      [userId, expenseId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    res.status(200).json({
      message: "Expense deleted successfully",
    });
    
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Server Error"
    });

  }
  
}

async function updateExpense(req, res) {

  try {
    const userId = req.user.id;

    const expenseId = req.params.id;

    const data = await pool.query(
      `SELECT * FROM expenses
      WHERE id = $1
      AND user_id = $2`,
      [expenseId, userId]
    );

    if (data.rows.length === 0) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    const expense = data.rows[0];

    const title = req.body.title ?? expense.title;
    const amount = req.body.amount ?? expense.amount;
    const description = req.body.description ?? expense.description;

    const result = await pool.query(
      `UPDATE expenses
      SET
        title = $1,
        amount = $2,
        description = $3
      WHERE id = $4
      AND user_id = $5
      RETURNING *`,
      [title, amount, description, expenseId, userId]
    );

    if (result.rowCount == 0) {
      return res.status(404).json({
        message: "Expense not found"
      });
    }

    res.status(200).json({
      updated_expense: result.rows
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Server Error"
    });
  }
  
}

module.exports = {
  createExpense, getExpense, totalExpense,
  categoryTotalExpense, categoryExpense,
  deleteExpense, updateExpense
};

const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const expenseController = require("../controllers/expense.controller");
const e = require("express");

const router = express.Router();

/**
 * POST /api/expense/create
 * Create Expenses
 */
router.post("/create", authMiddleware, expenseController.createExpense);

/**
 * GET api/expense/
 * Get all Expenses by user with pagination page & limit and sort & order
 */
router.get("/", authMiddleware, expenseController.getExpense);

/**
 * GET api/expense/total
 * Get total_amount of expenses by user
 */
router.get("/total", authMiddleware, expenseController.totalExpense);

/**
 * POST api/expense/total_cat
 * Get total_amount of every category expenses by user
 */
router.get("/category-total", authMiddleware, expenseController.categoryTotalExpense);

/**
 * POST api/expense/category
 * Get expenses by category and user
 */
router.post("/category", authMiddleware, expenseController.categoryExpense);

/**
 * DELETE api/expense/delete:id
 * Delete the expense from the DB by id and user
 */
router.delete("/delete/:id", authMiddleware, expenseController.deleteExpense);

/**
 * PATCH api/expense/update:id
 * Update the expense details by user and id
 */
router.patch("/update/:id", authMiddleware, expenseController.updateExpense);

module.exports = router;
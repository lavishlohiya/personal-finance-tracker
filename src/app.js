const express = require("express");
const cookieParser = require("cookie-parser");
const authRouter = require("./routes/auth.routes");
const expenseRouter = require("./routes/expense.routes");

const app = express();

app.use(express.json());
app.use(cookieParser());

/**
 * Auth Router /api/auth
 */
app.use("/api/auth", authRouter);

/**
 * Expense Router /api/expense
 */
app.use("/api/expense", expenseRouter);

module.exports = app;
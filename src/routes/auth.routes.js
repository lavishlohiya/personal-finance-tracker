const express = require("express");
const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");

const router = express.Router();

/**
 * POST /api/auth/register
 * USE to register user
 */
router.post("/register", authController.registerUser);

/**
 * POST /api/auth/login
 * USE to login user 
 */
router.post("/login", authController.loginUser);

module.exports = router;
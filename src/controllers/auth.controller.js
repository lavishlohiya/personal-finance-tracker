const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

async function registerUser(req, res) {
  const { email, password } = req.body;

  const isEmailExist = await pool.query(
    "SELECT EXISTS(SELECT 1 FROM users WHERE email = $1)",
    [email],
  );

  if (isEmailExist.rows[0].exists) {
    return res.status(401).json({
      message: "User already exist with this email",
    });
  }

  try {
    const hashpassword = await bcrypt.hash(password, 10);

    await pool.query("INSERT INTO users(email, password) VALUES($1, $2)", [
      email,
      hashpassword,
    ]);

    return res.status(201).json({
      message: "User register successfully",
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      err,
    });
  }
}

async function loginUser(req, res) {
  try {
    const { email, password } = req.body;

    const result = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);

    if (result.rows.length === 0) {
      return res.status(401).json({
        message: "User does not exist",
      });
    }

    const user = result.rows[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    res.status(200).json({
      message: "Login successfully",
      token,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Server Error",
    });
  }
}

module.exports = { registerUser, loginUser };

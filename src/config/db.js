const { Client } = require("pg");

const pool = new Client({
  host: process.env.HOST,
  port: process.env.PORT,
  database: process.env.DATABASE,
  user: process.env.USER,
  password: process.env.PASSWORD,
});

pool.connect().then(() => console.log("connected"));

module.exports = pool;

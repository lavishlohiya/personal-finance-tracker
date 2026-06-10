require("dotenv").config();
const app = require("./src/app");
const cookieParser = require("cookie-parser");


app.listen(1005, () => {
    console.log("Server is running on PORT 1005")
});
const express = require("express");
const errorHandler = require("./middleware/errorHandler"); // 🔥 fixed case
const dotenv = require("dotenv").config();
const connectDb = require("./config/dbConnection");

// connect to MongoDB once
connectDb();

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use("/api/contacts", require("./routes/contactRoutes"));
app.use("/api/users", require("./routes/userRoutes"));

// Middleware should always go after routes
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

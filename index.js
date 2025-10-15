const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const app = express();
const cors = require("cors");

const employeeRouter = require("./routes/employeeRoutes");

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads")); // serve uploaded photos

app.use("/api/employee", employeeRouter);

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Backend Server Running on Port ${PORT}`);
});

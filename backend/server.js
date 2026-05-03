const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Expense = require("./models/Expense");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/expenseDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Add expense
app.post("/add", async (req, res) => {
  const expense = new Expense(req.body);
  await expense.save();
  res.send(expense);
});

// Get all expenses
app.get("/expenses", async (req, res) => {
  const expenses = await Expense.find();
  res.send(expenses);
});

// Delete expense
app.delete("/delete/:id", async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.send({ message: "Deleted successfully" });
});

// Update expense
app.put("/update/:id", async (req, res) => {
  const updated = await Expense.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.send(updated);
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});

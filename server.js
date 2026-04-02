const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/floodRelief")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));


// ================= MODEL =================
const beneficiarySchema = new mongoose.Schema({
  name: String,
  aadhaar: String,
  village: String,
  status: {
    type: String,
    enum: ["Pending", "Approved", "Disbursed"],
    default: "Pending"
  }
});

const Beneficiary = mongoose.model("Beneficiary", beneficiarySchema);


// ================= API ROUTES =================

// Add beneficiary
app.post("/add-beneficiary", async (req, res) => {
  try {
    const { aadhaar } = req.body;

    // check duplicate
    const existing = await Beneficiary.findOne({ aadhaar });

    if (existing) {
      return res.status(400).json({ message: "Duplicate Aadhaar detected" });
    }

    const data = new Beneficiary(req.body);
    await data.save();

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all beneficiaries
app.get("/beneficiaries", async (req, res) => {
  try {
    const data = await Beneficiary.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ================= SERVER =================
app.listen(5000, () => {
  console.log("Server running on port 5000");
});const transactionSchema = new mongoose.Schema({
  donorName: String,
  amount: Number,
  event: String,
  timestamp: {
    type: Date,
    default: Date.now
  }
});

const Transaction = mongoose.model("Transaction", transactionSchema);app.post("/donate", async (req, res) => {
  try {
    const txn = new Transaction(req.body);
    await txn.save();
    res.json(txn);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});app.get("/donations", async (req, res) => {
  try {
    const data = await Transaction.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});app.post("/update-status/:id", async (req, res) => {
  try {
    const updated = await Beneficiary.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});app.get("/beneficiaries/:event", async (req, res) => {
  const data = await Beneficiary.find({ event: req.params.event });
  res.json(data);
});app.get("/total-donations/:event", async (req, res) => {
  try {
    const result = await Transaction.aggregate([
      { $match: { event: req.params.event } },
      {
        $group: {
          _id: null,
          totalAmount: { $sum: "$amount" }
        }
      }
    ]);

    res.json(result[0] || { totalAmount: 0 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
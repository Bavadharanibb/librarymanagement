const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(cors());
app.use(express.json());

// 🔹 CONNECT ROUTES (THIS LINE MUST EXIST)
const bookRoutes = require("./routes/bookRoutes");
app.use("/books", bookRoutes);

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/libraryDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Test route
app.get("/", (req, res) => {
    res.send("Library Management Backend Running");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
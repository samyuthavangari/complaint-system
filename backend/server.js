const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const authRoutes = require("./routes/auth");
const complaintRoutes = require("./routes/complaints");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/complaints", complaintRoutes);

// test route
app.get("/", (req, res) => {
  res.send("Complaint Management Backend Running");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("AI Receptionist Server is running");
});

// Fake availability check
app.post("/check-availability", (req, res) => {
  res.json({
    availableSlots: ["10:30", "13:00", "15:30"]
  });
});

// Fake booking
app.post("/book-appointment", (req, res) => {
  const { name, time } = req.body;
  console.log(`Booked ${name} at ${time}`);

  res.json({ status: "confirmed" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

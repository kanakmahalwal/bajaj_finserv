import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(express.json());

// Root route (just for testing)
app.get("/", (req, res) => {
  res.send("BFHL API running");
});

// BFHL route
app.post("/bfhl", (req, res) => {
  const { data } = req.body;

  const numbers = [];
  const alphabets = [];

  if (Array.isArray(data)) {
    data.forEach((item) => {
      if (!isNaN(item)) {
        numbers.push(String(item)); // numbers as strings
      } else if (/^[A-Za-z]$/.test(item)) {
        alphabets.push(item);
      }
    });
  }

  res.json({
    is_success: true,
    user_id: "kanak_29082005", // your name + DOB (example)
    email: "kanak@example.com", // replace with your email
    roll_number: "12345",       // replace with your roll no
    numbers,
    alphabets,
  });
});

// Port for Render
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

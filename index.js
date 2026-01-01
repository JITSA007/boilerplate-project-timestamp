const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors({optionsSuccessStatus: 200}));

// Root endpoint
app.get("/", (req, res) => {
  res.send("Timestamp Microservice is running!");
});

// The actual API endpoint
app.get("/api/:date?", (req, res) => {
  let dateInput = req.params.date;
  let date;

  // If empty, use current date
  if (!dateInput) {
    date = new Date();
  } else {
    // If input is purely numbers, treat as Unix timestamp (ms)
    if (/^\d+$/.test(dateInput)) {
      date = new Date(parseInt(dateInput));
    } else {
      date = new Date(dateInput);
    }
  }

  // Handle invalid dates
  if (date.toString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  // Response format required by freeCodeCamp
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

app.listen(3000, () => console.log('Server is active on port 3000'));
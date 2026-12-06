const express = require("express");

const app = express();
const PORT = 3000;

// Find odd numbers between start and end (both provided via route parameters)
app.get("/odd/:start/:end", (req, res) => {
  const start = Number(req.params.start);
  const end = Number(req.params.end);

  if (!Number.isInteger(start) || !Number.isInteger(end)) {
    return res.status(400).json({
      error: "Both start and end must be valid integers.",
    });
  }

  if (start > end) {
    return res.status(400).json({
      error: "Start value must be less than or equal to end value.",
    });
  }

  const oddNumbers = [];
  for (let i = start; i <= end; i++) {
    if (Math.abs(i % 2) === 1) {
      oddNumbers.push(i);
    }
  }

  res.json({
    start,
    end,
    count: oddNumbers.length,
    oddNumbers,
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`P6 Server running at http://localhost:${PORT}`);
  });
}

module.exports = app;

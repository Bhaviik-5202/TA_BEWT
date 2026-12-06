const express = require("express");

const app = express();
const PORT = 3000;

// Multiple route parameters in one URL path
app.get("/users/:userId/orders/:orderId", (req, res) => {
  const { userId, orderId } = req.params;
  res.json({
    message: `Fetching Order #${orderId} for User #${userId}`,
    userId,
    orderId,
  });
});

app.get("/department/:branch/semester/:sem", (req, res) => {
  const { branch, sem } = req.params;
  res.json({
    branch: branch.toUpperCase(),
    semester: Number(sem),
    message: `Showing subjects for ${branch.toUpperCase()} Semester ${sem}`,
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`P3 Server running at http://localhost:${PORT}`);
  });
}

module.exports = app;

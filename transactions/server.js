const express = require("express");

const app = express();
const PORT = 3001;

app.get("/api/transactions", (req, res) => {
  res.json({
    message: "Transactions service working",
    data: [
      { user: "test@test.com", amount: 500, type: "deposit" },
      { user: "test@test.com", amount: 200, type: "withdraw" }
    ]
  });
});

app.listen(PORT, () => {
  console.log(`Transactions service running on port ${PORT}`);
});
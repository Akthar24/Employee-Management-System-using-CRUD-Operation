process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());               // ✅ ADD THIS
app.use(express.json());

// Routes
app.use('/api/users', require('./routes/user.routes'));

app.get("/", (req, res) => {
  res.send("Server is running successfully");
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});

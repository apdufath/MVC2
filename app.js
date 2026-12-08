require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const courseRoutes = require("./routes/courseRoutes");

const app = express();

app.use(express.json());
app.use("/api/courses", courseRoutes);

const port = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(port, () => console.log(`Server running on port ${port}`));
});

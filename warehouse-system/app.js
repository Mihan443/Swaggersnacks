const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const morgan = require("morgan");
const mongoose = require("mongoose");
const warehouseRoutes = require("./routes/warehouse");

const app = express();
const PORT = process.env.PORT || 3000;

// Connect MongoDB
mongoose
  .connect("mongodb://localhost:27017/warehouse", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB Connected successfully.!"))
  .catch((err) => console.error("MongoDB Connection Error"));

app.use(cors());
app.use(bodyParser.json());
app.use(morgan("dev"));
app.use("/warehouse", warehouseRoutes);

app.get("/", (req, res) => {
  res.send("Service Started Success.");
});

const warehouseRouter = require("./routes/warehouse");
app.use("/warehouse", warehouseRouter);

app.listen(PORT, () => {
  console.log(`Server is listening ${PORT}`);
});

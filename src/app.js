const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const couponRoutes = require("./routes/couponRoutes");
app.use("/coupons", couponRoutes);
app.get("/demo-user", (req, res) => {
  res.json({
    email: "hire-me@anshumat.org",
    password: "HireMe@2025!"
  });
});

app.listen(3000, () => console.log("Server running on port 3000"));

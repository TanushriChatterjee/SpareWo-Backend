const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const cors = require("cors")

const userRoutes = require("./routes/customerRoutes");

// Middleware
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());

app.use("/uploads", express.static("uploads"));
app.use('/customer',userRoutes);

app.use('/',require('./routes/merchantRoutes'))

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});

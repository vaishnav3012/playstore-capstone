const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/playstore")
.then(()=>console.log("MongoDB Connected"));

app.use("/auth", require("./routes/authRoutes"));
app.use("/apps", require("./routes/appRoutes"));
app.use("/reviews", require("./routes/reviewRoutes"));

app.listen(5000, () => console.log("Server running on 5000"));
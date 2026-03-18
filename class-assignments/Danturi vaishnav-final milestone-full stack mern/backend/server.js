const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const programRoutes = require("./routes/programRoutes");
const enrollRoutes = require("./routes/enrollRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/programs", programRoutes);
app.use("/api/enroll", enrollRoutes);

app.use(errorHandler);

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
 console.log("MongoDB Connected");

 if(process.env.NODE_ENV !== "test"){
   app.listen(process.env.PORT,()=>{
     console.log(`Server running on ${process.env.PORT}`);
   });
 }

})
.catch(err=>console.log(err));

module.exports = app;
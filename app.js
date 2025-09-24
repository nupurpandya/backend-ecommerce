const express = require("express");
const categoryRoutes = require("./routes/categoryRoutes");
const cors = require("cors");
const corsOptions = {
  origin: ["http://localhost:4200"], // allowed origins
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
};


const app = express();

const userRouter = require("./routes/userRoutes");
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use("/user", userRouter);
app.use("/categories", categoryRoutes);


module.exports = app;

import dotenv from "dotenv";
dotenv.config();
import express from "express";
import dns from "dns";
import mongoose from "mongoose";
import router from "./src/routes/user.route.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
dns.setServers(["8.8.8.8", "8.8.4.4"]);

app.use("/api", router);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
  });

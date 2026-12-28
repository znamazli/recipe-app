import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import recipeRoutes from "./routes/recipeRoutes.js";

const app = express();

app.use(express.json());
app.use(express.static("public"));
app.use("/api/recipes", recipeRoutes);

await mongoose.connect(process.env.MONGO_URI);
console.log("MongoDB qoşuldu");

app.listen(3000, () => console.log("http://localhost:3000"));
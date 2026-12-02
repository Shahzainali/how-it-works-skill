import express from "express";
import { ordersRouter } from "./routes/orders.js";

const app = express();
app.use(express.json());
app.use("/orders", ordersRouter);

app.listen(process.env.PORT || 4000, () => console.log("API ready"));

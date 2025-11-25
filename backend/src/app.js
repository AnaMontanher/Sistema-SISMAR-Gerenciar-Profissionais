import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import profissionaisRoutes from "./routes/profissionaisRoutes.js";

const PORT = process.env.PORT;

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", profissionaisRoutes);

app.get("/", (req, res) => {
  res.json({ message: "API SOFTWARE SISMAR ESTÁ ROSANDO" });
});

app.use((req, res) => {
  res.status(404).json({
    error: "Rota não encontrada.",
  });
});
console.log(PORT);

app.listen(PORT, () => {
  console.log(PORT);
});

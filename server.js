import express from "express";
import "./config/env.js";
import cors from "cors";
import connectDB from "./config/db.js";
import alunoRoutes from "./routes/alunoRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

connectDB();

app.use("/aluno", alunoRoutes);

app.listen(PORT, () => console.log(`Server aberto na porta ${PORT}`));
import express from "express";
import { cadastrarAluno, listarAlunos, gravarAlunoEmArquivo, listarAlunosDeArquivo } from "../controllers/alunoController.js";

const router = express.Router();

router.post("/cadastrar-db", cadastrarAluno);
router.get("/listar-db", listarAlunos);
router.post("/cadastrar", gravarAlunoEmArquivo);
router.get("/listar", listarAlunosDeArquivo);

export default router;
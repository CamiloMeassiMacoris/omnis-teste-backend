import Aluno from "../models/aluno.js";
import fs from 'fs';

const filePath = 'alunos.json';

export const cadastrarAluno = async (req, res) => {
  try {
    const aluno = new Aluno(req.body);
    await aluno.validate();
    
    if (await Aluno.findOne({ $or: [{ matricula: req.body.matricula }, { email: req.body.email }] })) {
      return res.status(409).json({ error: 'Aluno já cadastrado com esta matrícula ou email.' });
    }
    
    const novoAluno = await Aluno.create(req.body);
    res.status(201).json(novoAluno);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const listarAlunos = async (req, res) => {
  try {
    const listaDeAlunos = await Aluno.find();
    res.json(listaDeAlunos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const gravarAlunoEmArquivo = async (req, res) => {
  try {
    const aluno = new Aluno(req.body);
    await aluno.validate();

    let alunos = [];
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf-8');
      alunos = JSON.parse(data);
    }

    const jaExiste = alunos.some(a => a.matricula === req.body.matricula || a.email === req.body.email);
    if (jaExiste) {
      return res.status(409).json({ error: 'Aluno já cadastrado com esta matrícula ou email.' });
    }
    alunos.push(req.body);
    fs.writeFileSync(filePath, JSON.stringify(alunos, null, 2));
    res.status(201).send('Aluno gravado em arquivo com sucesso!');
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export const listarAlunosDeArquivo = (req, res) => {
  try {        
    let alunos = [];
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf-8');
      alunos = JSON.parse(data);
    }
    res.json(alunos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
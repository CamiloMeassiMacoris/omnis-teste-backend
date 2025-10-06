import mongoose from "mongoose";

const alunoSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: true
  },
  email: String,
  dataNascimento: {
    type: Date,
    required: true
  },
  matricula: {
    type: String,
    required: true
  }
});

export default mongoose.model("Aluno", alunoSchema);
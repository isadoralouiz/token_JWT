import { Router } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import authMiddleware from "../middleware/auth.middleware.js";

const router = Router();

// Banco de dados em memória
const users = [];

// Rota de registro
router.post("/register", async (req, res) => {
  const { username, password } = req.body;

  // Verifica se o usuário já existe
  const userExist = users.find((u) => u.username === username);
  if (userExist) {
    return res.status(400).json({ message: "Usuário já existe" });
  }

  // Criptografa a senha
  const hashedPassword = await bcrypt.hash(password, 10);

  // Salva o usuário
  users.push({ username, password: hashedPassword });
  res.json({ message: "Usuário registrado com sucesso" });
});

// Rota de login
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  // Busca usuário
  const user = users.find((u) => u.username === username);
  if (!user) {
    return res.status(400).json({ message: "Usuário não encontrado" });
  }

  // Verifica senha
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(400).json({ message: "Senha inválida" });
  }

  // Cria token JWT
  const token = jwt.sign({ username }, "secreta123", { expiresIn: "1h" });

  // Retorna token
  res.json({ token });
});

// Rota protegida (exige token)
router.get("/profile", authMiddleware, (req, res) => {
  res.json({ message: `Bem-vindo ${req.user.username}` });
});

export default router;
    
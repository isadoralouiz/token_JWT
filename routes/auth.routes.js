import { Router } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import authMiddleware from "../middleware/auth.middleware.js";

const router = Router();

//Bnaco de dados em Memória
const users = [];

//Rota registro
router.post("/register", async(req, res) => {
    const {username, password} = req.body;

    const userExist = users.find((u) => u.username === username);
    if(userExist){
        return res.status(400).json({message:"Usuário já exixte"});
    }

    const hashePassword = await bcrypt.hash(password, 10);
    users.push({username, password:hashePassword});
    res.json({message:"Usuário registrado com sucesso"})
});

//Rota de Login
router.post("/login", async (req, res) => {
    const {username,password} = req.body;

    const user = users.find((u) => u.username === username);
    if(!user) {
        return res.status(400).json({message:"Usuário não encontrado"});
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if(!isPasswordValid) {
        return res.status(400).json({message:"Senha inválida"})
    }
    
    const token = jwt.sign({username}, "secreta123",
        {expiresIn:"1h"});
        res.json({token});
})

//Rota protegida
router.get("/profile", authMiddleware, (req, res) => {
    res.json({message:`Bem-Vindo ${req.user.username}`})
});

export default router;
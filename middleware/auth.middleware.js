import jwt from "jsonwebtoken";

function authMiddleware(req, res, next) {
  // Pega o token do header Authorization
  const token = req.headers["authorization"];

  if (!token) {
    return res.status(401).json({ message: "Token não fornecido" });
  }

  try {
    // Verifica e decodifica o token usando a chave secreta
    const decoded = jwt.verify(token, "secreta123");
    
    // Adiciona os dados do token no request
    req.user = decoded;

    // Passa para a próxima função/rota
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token inválido" });
  }
}

export default authMiddleware;

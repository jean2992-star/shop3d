import express from "express";
import sqlite3 from "sqlite3";
import bcrypt from "bcrypt";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const db = new sqlite3.Database("./shop3d.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      senha_hash TEXT,
      provider TEXT NOT NULL DEFAULT 'local',
      criado_em DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

app.post("/api/auth/login", async (req, res) => {
  const { nome, email, senha, provider = "local" } = req.body;
  if (!nome || !email) {
    return res.status(400).json({ error: "Nome e e-mail são obrigatórios." });
  }

  const senhaHash = senha ? await bcrypt.hash(senha, 10) : null;

  db.run(
    `INSERT INTO usuarios (nome, email, senha_hash, provider)
     VALUES (?, ?, ?, ?)
     ON CONFLICT(email) DO UPDATE SET
       nome = excluded.nome,
       provider = excluded.provider`,
    [nome.trim(), email.trim().toLowerCase(), senhaHash, provider],
    function (err) {
      if (err) {
        console.error("Erro SQLite:", err.message);
        return res.status(500).json({ error: "Erro ao salvar usuário no banco." });
      }
      return res.json({
        ok: true,
        user: {
          id: this.lastID,
          nome: nome.trim(),
          email: email.trim().toLowerCase(),
          provider
        }
      });
    }
  );
});

app.listen(3000, () => {
  console.log("API de login rodando em http://localhost:3000");
});
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import { connectDB } from './config/database'; // importa a função de conexão
import authRoutes from './routes/auth.routes'; // importa as rotas de auth


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.get('/', (_req, res) => {
  res.send('API rodando 🚀');
});

// Rotas de autenticação
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 3333;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
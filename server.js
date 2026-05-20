require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const transactionRoutes = require('./routes/transactions');
const authMiddleware = require('./middleware/authMiddleware');

const app = express();
app.use(cors());
app.use(express.json());

// Routes publiques
app.use('/auth', authRoutes);

// Routes protégées
app.use('/transactions', authMiddleware, transactionRoutes);

app.listen(3000, () => console.log('🚀 Serveur prêt sur http://localhost:3000'));
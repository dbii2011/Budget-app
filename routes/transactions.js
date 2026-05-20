const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

router.get('/', async (req, res) => {
  try {
    const transactions = await prisma.transaction.findMany({
      where: { userId: req.userId },
      orderBy: { date: 'desc' }
    });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  const { label, amount, type, category } = req.body;
  try {
    const transaction = await prisma.transaction.create({
      data: {
        label,
        amount: parseFloat(amount),
        type,
        category,
        userId: req.userId
      }
    });
    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await prisma.transaction.delete({
      where: { id: parseInt(req.params.id), userId: req.userId }
    });
    res.json({ message: 'Transaction supprimée' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/stats', async (req, res) => {
  try {
    const transactions = await prisma.transaction.findMany({
      where: { userId: req.userId }
    });
    const revenus = transactions
      .filter(t => t.type === 'revenu')
      .reduce((sum, t) => sum + t.amount, 0);
    const depenses = transactions
      .filter(t => t.type === 'depense')
      .reduce((sum, t) => sum + t.amount, 0);
    res.json({
      solde: revenus - depenses,
      revenus,
      depenses
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
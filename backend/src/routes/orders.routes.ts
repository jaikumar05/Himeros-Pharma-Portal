import { Router } from 'express';
import { prisma } from '../prisma';

export const ordersRouter = Router();

ordersRouter.get('/', async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      orderBy: { date: 'desc' },
      include: {
        items: true
      }
    });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

ordersRouter.post('/', async (req, res) => {
  try {
    const newOrder = await prisma.order.create({
      data: req.body
    });
    res.json(newOrder);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create order' });
  }
});

ordersRouter.patch('/:id/status', async (req, res) => {
  const { status, approvedBy } = req.body;
  try {
    const updatedOrder = await prisma.order.update({
      where: { id: req.params.id },
      data: { status, approvedBy }
    });
    res.json(updatedOrder);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update order status' });
  }
});

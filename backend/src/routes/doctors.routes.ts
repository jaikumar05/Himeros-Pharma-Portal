import { Router } from 'express';
import { prisma } from '../prisma';

export const doctorsRouter = Router();

doctorsRouter.get('/', async (req, res) => {
  try {
    const doctors = await prisma.user.findMany({
      where: { role: 'Doctor' }
    });
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch doctors' });
  }
});

doctorsRouter.post('/', async (req, res) => {
  try {
    const newDoctor = await prisma.user.create({
      data: {
        ...req.body,
        role: 'Doctor'
      }
    });
    res.json(newDoctor);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create doctor' });
  }
});

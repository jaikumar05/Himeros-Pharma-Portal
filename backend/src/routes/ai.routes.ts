import { Router } from 'express';
import { processDoctorRequest } from '../services/aiAgent.service';

export const aiRouter = Router();

aiRouter.post('/request-meds', async (req, res) => {
  const { userId, requestText, doctorName } = req.body;
  if (!userId || !requestText || !doctorName) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  try {
    const order = await processDoctorRequest(userId, requestText, doctorName);
    res.json(order);
  } catch (err: any) {
    console.error('AI Request Error:', err);
    res.status(500).json({ error: err.message || 'Failed to process request via AI Agent' });
  }
});

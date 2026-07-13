import express from 'express';
import cors from 'cors';
import { authRouter } from './routes/auth.routes';
import { productsRouter } from './routes/products.routes';
import { doctorsRouter } from './routes/doctors.routes';
import { ordersRouter } from './routes/orders.routes';
import { aiRouter } from './routes/ai.routes';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/products', productsRouter);
app.use('/api/doctors', doctorsRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/ai', aiRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});

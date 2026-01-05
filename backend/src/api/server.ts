import express from 'express';
import bodyParser from 'body-parser';
import path from 'path';
import { InMemoryProductRepo } from '../infrastructure/repositories/inMemoryProductRepo';
import { InMemoryOrderRepo } from '../infrastructure/repositories/inMemoryOrderRepo';
import { ProductService } from '../application/productService';
import { OrderService } from '../application/orderService';
import { PaymentGateway } from '../infrastructure/paymentGateway';
import { ShipmentService } from '../infrastructure/shipmentService';

const productRepo = new InMemoryProductRepo();
const orderRepo = new InMemoryOrderRepo();
const payment = new PaymentGateway();
const shipment = new ShipmentService();

const productService = new ProductService(productRepo);
const orderService = new OrderService(orderRepo, productRepo, payment, shipment);

const app = express();
app.use(bodyParser.json());

// Serve frontend static (React SPA) from project frontend folder
const frontendPath = path.resolve(__dirname, '..', '..', '..', 'frontend');
app.use(express.static(frontendPath));
app.get('/', (_req, res) => res.sendFile(path.join(frontendPath, 'index.html')));

app.post('/products', async (req, res) => {
  const { id, name, priceCents } = req.body;
  try {
    await productService.addProduct(id, name, priceCents);
    res.status(201).json({ ok: true });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/products', async (_req, res) => {
  res.json(await productService.list());
});

app.post('/orders', async (req, res) => {
  const { id, items } = req.body;
  try {
    const order = await orderService.createOrder(id, items);
    res.status(201).json(order);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/orders/:id', async (req, res) => {
  const id = req.params.id;
  const order = await orderRepo.findById(id);
  if (!order) return res.status(404).json({ error: 'not found' });
  res.json(order);
});

app.post('/orders/:id/pay', async (req, res) => {
  try {
    const r = await orderService.payOrder(req.params.id);
    res.json(r);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/orders/:id/ship', async (req, res) => {
  try {
    const r = await orderService.shipOrder(req.params.id);
    res.json(r);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));

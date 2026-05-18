import { prisma } from '../prisma.js';

export async function index(req, res) {
  const services = await prisma.service.findMany({ orderBy: { name: 'asc' } });
  res.json(services);
}

export async function create(req, res) {
  const { name, duration } = req.body;
  const service = await prisma.service.create({ data: { name, duration: parseInt(duration) } });
  res.status(201).json(service);
}

export async function remove(req, res) {
  try {
    await prisma.service.delete({ where: { id: Number(req.params.id) } });
    res.status(204).send();
  } catch {
    res.status(400).json({ error: 'Serviço em uso' });
  }
}

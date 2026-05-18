import { prisma } from '../prisma.js';

export async function index(req, res) {
  const barbers = await prisma.barber.findMany({
    orderBy: { name: 'asc' },
    include: { services: { include: { service: true } } }
  });
  res.json(barbers);
}

export async function create(req, res) {
  const { name, phone, services } = req.body;
  const barber = await prisma.barber.create({
    data: {
      name, phone,
      services: { create: services?.map(s => ({ serviceId: s.serviceId, price: parseFloat(s.price) })) || [] }
    },
    include: { services: { include: { service: true } } }
  });
  res.status(201).json(barber);
}

export async function remove(req, res) {
  await prisma.barber.update({ where: { id: Number(req.params.id) }, data: { active: false } });
  res.status(204).send();
}

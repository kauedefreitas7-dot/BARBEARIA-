import bcrypt from 'bcrypt';
import { prisma } from '../prisma.js';

export async function index(req, res) {
  const users = await prisma.user.findMany({ select: { id: true, name: true, email: true, createdAt: true }, orderBy: { name: 'asc' } });
  res.json(users);
}

export async function create(req, res) {
  const { name, email, password } = req.body;
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) return res.status(400).json({ error: 'E-mail em uso' });

  const hash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({ data: { name, email, password: hash }, select: { id: true, name: true, email: true } });
  res.status(201).json(user);
}

export async function remove(req, res) {
  if (req.user.id === Number(req.params.id)) return res.status(403).json({ error: 'Não pode deletar a si mesmo' });
  await prisma.user.delete({ where: { id: Number(req.params.id) } });
  res.status(204).send();
}

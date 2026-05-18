import { prisma } from '../prisma.js';

export async function index(req, res) {
  const appointments = await prisma.appointment.findMany({
    orderBy: [{ appointmentDate: 'asc' }, { appointmentTime: 'asc' }],
    include: { barber: { select: { name: true } }, service: { select: { name: true, duration: true } } }
  });
  res.json(appointments);
}

export async function create(req, res) {
  const data = req.body;
  const appointment = await prisma.appointment.create({
    data: { ...data, barberId: Number(data.barberId), serviceId: Number(data.serviceId), status: 'scheduled' }
  });
  res.status(201).json(appointment);
}

export async function update(req, res) {
  const { status } = req.body;
  const appointment = await prisma.appointment.update({
    where: { id: Number(req.params.id) },
    data: { status }
  });
  res.json(appointment);
}

import { Router } from 'express';
import { auth } from './middleware/auth.js';
import * as authController from './controllers/authController.js';
import * as userController from './controllers/userController.js';
import * as barberController from './controllers/barberController.js';
import * as serviceController from './controllers/serviceController.js';
import * as appointmentController from './controllers/appointmentController.js';

const routes = Router();

// Auth
routes.post('/auth/register', authController.register);
routes.post('/auth/login', authController.login);
routes.get('/auth/me', auth, authController.me);

// Users
routes.get('/users', auth, userController.index);
routes.post('/users', auth, userController.create);
routes.delete('/users/:id', auth, userController.remove);

// Barbers
routes.get('/barbers', auth, barberController.index);
routes.post('/barbers', auth, barberController.create);
routes.delete('/barbers/:id', auth, barberController.remove);

// Services
routes.get('/services', auth, serviceController.index);
routes.post('/services', auth, serviceController.create);
routes.delete('/services/:id', auth, serviceController.remove);

// Appointments
routes.get('/appointments', auth, appointmentController.index);
routes.post('/appointments', auth, appointmentController.create);
routes.put('/appointments/:id', auth, appointmentController.update);

export default routes;

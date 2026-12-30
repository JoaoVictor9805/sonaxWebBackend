import Fastify from 'fastify';
import cors from '@fastify/cors';
import dadosRoutes from './routes/dadosRoutes.js';

const servidor = Fastify({ logger: true })

await servidor.register(cors, {
    origin: process.env.client_origin,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE']
})

await servidor.register(dadosRoutes, { prefix: '/dados' });

export default servidor;
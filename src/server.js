import Fastify from 'fastify';
import cors from '@fastify/cors';

const servidor = Fastify({ logger: true })

await servidor.register(cors, {
    origin: 'http://localhost:5173'
})

const opcoes = {
    schema: {
        response: {
            200: {
                type: 'object',
                properties: {
                    nome: { type: 'string' },
                    cpf: { type: 'string' },
                    data_nascimento: { type: 'string' }
                }
            }
        }
    }
}

servidor.get('/dados', opcoes, async (request, reply) => {
    return {
        nome: 'joao',
        cpf: '12345678910',
        data_nascimento: '10/10/2000'
    }
})

const iniciar = async () => {
    try {
        await servidor.listen({ port: 3000 });
    } catch (erro) {
        servidor.log.error(erro);
        process.exit(1);
    }
};

iniciar();
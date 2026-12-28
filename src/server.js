import Fastify from 'fastify';
import cors from '@fastify/cors';

let proximoID = 3;

const pessoas = [
    { id: 1, nome: 'joao', cpf: '12345678910', data_nascimento: '10/10/2000' },
    { id: 2, nome: 'victor', cpf: '10987654321', data_nascimento: '11/11/2001' },
];

const servidor = Fastify({ logger: true })

await servidor.register(cors, {
    origin: process.env.client_origin
})

const opcoesGet = {
    schema: {
        response: {
            200: {
                type: 'array',
                items: {
                    type: 'object',
                    properties: {
                        id: { type: 'number' },
                        nome: { type: 'string' },
                        cpf: { type: 'string' },
                        data_nascimento: { type: 'string' }
                    }
                }
            }
        }
    }
}

const opcoesPost = {
    schema: {
        body: {
            type: 'object',
            required: ['nome', 'cpf', 'data_nascimento'],
            properties: {
                nome: { type: 'string' },
                cpf: { type: 'string' },
                data_nascimento: { type: 'string' }
            }
        },
        response: {
            201: {
                type: 'object',
                properties: {
                    id: { type: 'number' },
                    nome: { type: 'string' },
                    cpf: { type: 'string' },
                    data_nascimento: { type: 'string' }
                }
            }
        }
    }
};

servidor.get('/dados', opcoesGet, async (request, reply) => {
    return pessoas
})

servidor.post('/dados', opcoesPost, async (request, reply) => {
    const novaPessoa = {
        id: proximoID,
        nome: request.body.nome,
        cpf: request.body.cpf,
        data_nascimento: request.body.data_nascimento
    };

    proximoID += 1;
    pessoas.push(novaPessoa);

    return reply.code(201).send(novaPessoa);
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
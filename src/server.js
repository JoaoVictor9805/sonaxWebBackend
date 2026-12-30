import Fastify from 'fastify';
import cors from '@fastify/cors';
import pool from './db.js';

/*

let proximoID = 3;

const pessoas = [
    { id: 1, nome: 'joao', cpf: '12345678910', data_nascimento: '10/10/2000' },
    { id: 2, nome: 'victor', cpf: '10987654321', data_nascimento: '11/11/2001' },
];
*/

const servidor = Fastify({ logger: true })

await servidor.register(cors, {
    origin: process.env.client_origin,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE']
})

const idParamsSchema = {
    type: 'object',
    properties: {
        id: { type: 'integer' }
    }
};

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

const opcoesGetPorId = {
    schema: {
        params: idParamsSchema,
        response: {
            200: {
                type: 'object',
                properties: {
                    id: { type: 'number' },
                    nome: { type: 'string' },
                    cpf: { type: 'string' },
                    data_nascimento: { type: 'string' }
                }
            },
            404: {
                type: 'object',
                properties: {
                    erro: { type: 'string' }
                }
            }
        }
    }
};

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

const opcoesPut = {
    schema: {
        params: idParamsSchema,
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
            200: {
                type: 'object',
                properties: {
                    id: { type: 'number' },
                    nome: { type: 'string' },
                    cpf: { type: 'string' },
                    data_nascimento: { type: 'string' }
                }
            },
            404: {
                type: 'object',
                properties: {
                    erro: { type: 'string' }
                }
            }
        }
    }
};

const opcoesDelete = {
    schema: {
        params: idParamsSchema,
        response: {
            204: { type: 'null' },
            404: {
                type: 'object',
                properties: {
                    erro: { type: 'string' }
                }
            }
        }
    }
};

servidor.get('/dados', opcoesGet, async (request, reply) => {
    const result = await pool.query(
        'SELECT id, nome, cpf, data_nascimento FROM pessoas ORDER BY id ASC'
    );
    return reply.code(200).send(result.rows);
})

servidor.get('/dados/:id', opcoesGetPorId, async (request, reply) => {
    const { id } = request.params;

    const result = await pool.query(
        'SELECT id, nome, cpf, data_nascimento FROM pessoas WHERE id = $1',
        [id]
    );

    if (result.rows.length === 0) {
        return reply.code(404).send({ erro: 'Pessoa não encontrada' });
    }

    return reply.code(200).send(result.rows[0]);
});

servidor.post('/dados', opcoesPost, async (request, reply) => {
    const novaPessoa = {
        nome: request.body.nome,
        cpf: request.body.cpf,
        data_nascimento: request.body.data_nascimento
    };

    const result = await pool.query(
        'INSERT INTO pessoas (nome, cpf, data_nascimento) VALUES ($1, $2, $3) RETURNING id, nome, cpf, data_nascimento',
        [novaPessoa.nome, novaPessoa.cpf, novaPessoa.data_nascimento]
    );

    return reply.code(201).send(result.rows[0]);
})

servidor.put('/dados/:id', opcoesPut, async (request, reply) => {
    const { id } = request.params;
    const { nome, cpf, data_nascimento } = request.body;

    const result = await pool.query(
        'UPDATE pessoas SET nome = $1, cpf = $2, data_nascimento = $3 WHERE id = $4 RETURNING id, nome, cpf, data_nascimento',
        [nome, cpf, data_nascimento, id]
    );

    if (result.rows.length === 0) {
        return reply.code(404).send({ erro: 'Pessoa não encontrada' })
    }

    return reply.code(200).send(result.rows[0]);
})

servidor.delete('/dados/:id', opcoesDelete, async (request, reply) => {
    const { id } = request.params;

    const result = await pool.query(
        'DELETE FROM pessoas WHERE id = $1 RETURNING id',
        [id]
    );

    if (result.rows.length === 0) {
        return reply.code(404).send({ erro: 'Pessoa não encontrada' });
    }

    return reply.code(204).send();
});

const iniciar = async () => {
    try {
        await servidor.listen({ port: 3000 });
    } catch (erro) {
        servidor.log.error(erro);
        process.exit(1);
    }
};

iniciar();
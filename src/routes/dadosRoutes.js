import pool from '../config/db.js';
import {
    opcoesGet,
    opcoesGetPorId,
    opcoesPost,
    opcoesPut,
    opcoesDelete
} from '../schemas/dadosSchemas.js';

// Rotas básicas 'dados' 

export default async function dadosRoutes(servidor) {
    servidor.get('/', opcoesGet, async (request, reply) => {
        const result = await pool.query(
            'SELECT id, nome, cpf, data_nascimento FROM pessoas ORDER BY id ASC'
        );
        return reply.code(200).send(result.rows);
    })

    servidor.get('/:id', opcoesGetPorId, async (request, reply) => {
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

    servidor.post('/', opcoesPost, async (request, reply) => {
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

    servidor.put('/:id', opcoesPut, async (request, reply) => {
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

    servidor.delete('/:id', opcoesDelete, async (request, reply) => {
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
};

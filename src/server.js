import Fastify from 'fastify';

const servidor = Fastify({ logger: true })

const contrato = {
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

servidor.get('/dados', contrato, async (request, reply) => {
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
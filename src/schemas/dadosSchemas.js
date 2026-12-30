// Opções das rotas de dados

const idParamsSchema = {
    type: 'object',
    properties: {
        id: { type: 'integer' }
    }
};

const erroSchema = {
    type: 'object',
    properties: {
        erro: { type: 'string' }
    }
};

const pessoaSchema = {
    type: 'object',
    properties: {
        id: { type: 'number' },
        nome: { type: 'string' },
        cpf: { type: 'string' },
        data_nascimento: { type: 'string' }
    }
};

const pessoaBodySchema = {
    type: 'object',
    required: ['nome', 'cpf', 'data_nascimento'],
    properties: {
        nome: { type: 'string' },
        cpf: { type: 'string' },
        data_nascimento: { type: 'string' }
    }
};

export const opcoesGet = {
    schema: {
        response: {
            200: {
                type: 'array',
                items: pessoaSchema
            }
        }
    }
};

export const opcoesGetPorId = {
    schema: {
        params: idParamsSchema,
        response: {
            200: pessoaSchema,
            404: erroSchema
        }
    }
};

export const opcoesPost = {
    schema: {
        body: pessoaBodySchema,
        response: {
            201: pessoaSchema
        }
    }
};

export const opcoesPut = {
    schema: {
        params: idParamsSchema,
        body: pessoaBodySchema,
        response: {
            200: pessoaSchema,
            404: erroSchema
        }
    }
};

export const opcoesDelete = {
    schema: {
        params: idParamsSchema,
        response: {
            204: { type: 'null' },
            404: erroSchema
        }
    }
};
CREATE TABLE IF NOT EXISTS pessoas (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    cpf VARCHAR(11) NOT NULL,
    data_nascimento VARCHAR(10) NOT NULL
);

INSERT INTO pessoas (nome, cpf, data_nascimento) VALUES
    ('João', '12345678910', '10/10/2000'),
    ('Victor', '10987654321', '01/91/1999');
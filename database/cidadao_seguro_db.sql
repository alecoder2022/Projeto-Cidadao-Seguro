CREATE TABLE cidadao (
	id_cidadao int auto_increment PRIMARY KEY,
    nome varchar(50),
    cpf varchar(14),
    email varchar(50),
    telefone varchar(15),
    endereco varchar(100),
    data_nascimento date
);

CREATE TABLE agente (
	id_agente int auto_increment PRIMARY KEY,
    nome varchar(50),
    cpf varchar(14),
    email varchar(50),
    telefone varchar(15),
    matricula varchar(11),
    cargo varchar(20),
    turno varchar(11)
);

CREATE TABLE bairro (
	id_bairro int auto_increment PRIMARY KEY,
    nome_bairro varchar(50),
    zona varchar(20),
    populacao_estimada int(8),
    observacoes text(255)
);

CREATE TABLE ocorrencia (
	id_ocorrencia int auto_increment PRIMARY KEY,
    id_cidadao int (5),
    id_agente int (5),
    id_bairro int (5),
    tipo_ocorrencia varchar(30),
    descricao text(255),
    data_hora datetime,
    status_ocorrencia varchar(15),
    
    FOREIGN KEY (id_cidadao) REFERENCES cidadao(id_cidadao),
    FOREIGN KEY (id_agente) REFERENCES agente(id_agente),
    FOREIGN KEY (id_bairro) REFERENCES bairro(id_bairro)
);
--CRIANDO A TABELA DE PROFISSIONAIS
CREATE TABLE IF NOT EXISTS profissionais (
id INT AUTO_INCREMENT PRIMARY KEY,
cpf VARCHAR(14) NOT NULL UNIQUE,
nome varchar(100) not null,
email VARCHAR(100) NOT NULL, 
telefone varchar(15) NOT NULL,
genero char(1) ,
estCivil VARCHAR(50),
escolaridade VARCHAR(50) NOT NULL,
endereco VARCHAR(100) NOT NULL,
bairro VARCHAR(50) NOT NULL,
cidade VARCHAR(50) NOT NULL, 
uf VARCHAR(2) NOT NULL, 
cep VARCHAR(9) NOT NULL,
dtaNasc DATE NOT NULL, 
dtaInicio DATE NOT NULL,
especialidade VARCHAR(50),
funcao VARCHAR(50) NOT NULL,
vinculo VARCHAR(50) not null,
registro VARCHAR(50),
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP ) 

--INSERINDO UM DADO PARA TESTE
INSERT INTO profissionais(cpf,nome,email,telefone,escolaridade,endereco,bairro,cidade,uf,cep,dtaNasc,dtaInicio,funcao,vinculo)
values ('350.839.618-57','Ana','hhiraiwa1@gmail.com','(18) 98181-2169','Ensino Médio Completo','Rua Winston','JD Paulistano','Pres. Prudente','SP','19013-710','2000-08-01','2021-01-01','Secretária','Profissional');
update profissionais
set dtaNasc = '2000-08-01',
	dtaInicio = '2021-01-01'
    WHERE id = 1;
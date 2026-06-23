# Atividade Prática - Disciplina de Desenvolvimento Web

Este repositório contém o projeto desenvolvido para a atividade prática da disciplina de Desenvolvimento Web. A aplicação consiste em um sistema "completo" para a loja de poções "Poções e Soluções".

## Estrutura do Projeto

* backend/: API em Node.js com Express e Sequelize (utilizando banco de dados SQLite em memória).
* frontend/: React.

## Pré-requisitos

É necessário ter o Node.js instalado na máquina para executar a aplicação.

## Como Rodar o Backend

O backend inicializa o banco de dados em memória e popula automaticamente com as poções iniciais obrigatórias.

1. Abra um terminal e entre na pasta do backend:
   cd backend

2. Instale as dependências:
   npm install

3. Inicie o servidor:
   node server.js

O servidor backend estará rodando na porta 3000 (http://localhost:3000). Mantenha este terminal aberto.

## Como Rodar o Frontend

O frontend consome a API do backend e aplica a identidade visual solicitada (paleta escura em tons de roxo e dourado, utilizando a fonte Gill Sans).

1. Abra um segundo terminal (sem fechar o terminal do backend) e entre na pasta do frontend:
   cd frontend

2. Instale as dependências do projeto e do roteador:
   npm install
   npm install react-router-dom

3. Inicie o servidor de desenvolvimento:
   npm run dev

Abra o endereço indicado no terminal (geralmente http://localhost:5173/) no seu navegador.

## Informações de Acesso

* Área do Comprador: Acessível diretamente na página inicial (/), contendo a história da loja, contato no rodapé e a listagem de produtos com o botão de compra inativo.
* Área do Administrador: O acesso é feito pela rota /login ou clicando no link discreto posicionado no rodapé da página. Permite cadastrar, listar e remover poções.

### Credenciais de Admin:
* Usuário: merigold
* Senha: 123
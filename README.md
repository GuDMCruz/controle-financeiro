
# Controle Financeiro

## Sobre o projeto

O **Controle Financeiro** é uma aplicação web desenvolvida com o objetivo de facilitar o gerenciamento das finanças pessoais.

A plataforma permite que os usuários registrem e acompanhem suas receitas e despesas mensais, proporcionando uma visão mais clara de sua situação financeira. Por meio de gráficos e informações organizadas, o sistema ajuda no acompanhamento do fluxo financeiro e na tomada de decisões mais conscientes.

O principal objetivo é oferecer uma ferramenta simples, intuitiva e eficiente para auxiliar os usuários na organização de seu dinheiro.

## Funcionalidades

- Cadastro e gerenciamento de usuários.
- Registro de receitas e despesas.
- Acompanhamento das movimentações financeiras mensais.
- Visualização do saldo e do fluxo financeiro.
- Gráficos para facilitar a análise das finanças.
- Consulta de cotações de moedas estrangeiras.

## Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| Next.js | Desenvolvimento da aplicação web |
| React | Construção da interface |
| TypeScript | Tipagem estática e maior segurança no código |
| CSS | Estilização das páginas |
| Node.js | Ambiente de execução do backend |
| Supabase | banco de dados |
| Prisma ORM | Comunicação com o banco de dados |
| SQLite | Armazenamento de dados |
| Zod | Validação de dados |

## Screenshots

### Página de cadastro

![Página de cadastro](./docs/images/cadastro.png)

### Página de login

![Página de login](./docs/images/pagina-login.png)

### Dashboard financeiro

![Dashboard financeiro](./docs/images/dashboard.png)

### Gráficos e movimentações

![Gráficos financeiros](./docs/images/grafico.png)

## APIs externas

### AwesomeAPI

Está prevista a integração com a [AwesomeAPI](https://docs.awesomeapi.com.br/), uma API que disponibiliza informações sobre cotações de moedas.

Com essa integração, o sistema poderá apresentar as cotações do **dólar (USD)** e do **euro (EUR) em tempo real**, permitindo que os usuários acompanhem a variação dessas moedas diretamente na plataforma.


## Execução do projeto

### Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)

### 1. Clone o repositório

```bash
git clone URL_DO_REPOSITORIO
```

Entre na pasta do projeto:

```bash
cd NOME_DO_PROJETO
```

### 2. Instale as dependências

Instale as dependências do backend e do frontend, caso estejam em pastas separadas:

```bash
cd backend
npm install
```

```bash
cd ../frontend
npm install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env` na pasta do backend e configure as variáveis necessárias.

Exemplo:

```env
DATABASE_URL="file:./dev.db"
```

### 4. Configure o banco de dados

Execute os comandos do Prisma:

```bash
npx prisma generate
npx prisma migrate dev
```

### 5. Execute o projeto

Inicie o backend:

```bash
cd backend
npm run dev
```

Em outro terminal, inicie o frontend:

```bash
cd frontend
npm run dev
```

Após iniciar os servidores, acesse a aplicação pelo endereço:

```text
http://localhost:3001
```

## Integrantes

| Integrante | GitHub |
|---|---|
| João Pedro Garcia Torezan | [@JoaoPedroGarciaTorezan](https://github.com/JoaoPedroGarciaTorezan) |
| Gustavo Dominguito Miranda Cruz | [@GuDMCruz](https://github.com/GuDMCruz) |
| Lucas de Oliveira Paulino | [@Lucas-Paulino0](https://github.com/Lucas-Paulino0) |


---

**Projeto acadêmico — UNIFEI**

Desenvolvido como parte da disciplina de Programação Web.

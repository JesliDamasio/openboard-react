# OpenBoard React

Sistema de divulgação e gerenciamento de vagas de emprego, desenvolvido utilizando React e Vite.

## Integrantes

- Jesli
- Jean

## Sobre o projeto

O OpenBoard é uma aplicação web desenvolvida com o objetivo de facilitar a visualização, pesquisa e divulgação de oportunidades de emprego.

A plataforma permite que os usuários consultem vagas disponíveis, realizem pesquisas por títulos e filtrem oportunidades conforme categorias e modalidades de trabalho.

Também oferece um formulário para cadastro de novas vagas.

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- HTML5
- CSS3
- React Router
- LocalStorage
- ESLint

## Funcionalidades

- Listagem de vagas disponíveis.
- Pesquisa de vagas por título.
- Filtros por categoria e modalidade.
- Cadastro de novas oportunidades.
- Visualização dos detalhes das vagas.
- Armazenamento local de vagas cadastradas.
- Formulário de newsletter com validação.
- Página de erro 404 para rotas inexistentes.
- Layout responsivo.

## Estrutura do projeto

```text
openboard-react/
├── public/
│   └── api/
│       └── vagas.json
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── pages/
│   ├── services/
│   └── App.jsx
├── package.json
└── vite.config.js
```

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### 2. Entrar na pasta

```bash
cd openboard-react
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Executar a aplicação

```bash
npm run dev
```

### 5. Gerar versão de produção

```bash
npm run build
```

## Validação do projeto

Para verificar possíveis problemas no código:

```bash
npm run lint
```

## Considerações finais

O projeto OpenBoard React foi desenvolvido como atividade acadêmica, colocando em prática conceitos de desenvolvimento front-end, componentização, organização de código, gerenciamento de rotas e construção de interfaces utilizando React.

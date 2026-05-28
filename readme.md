# 🏥 Health Insurance Search System

<p align="center">
  <img src="https://img.shields.io/badge/Vue.js-Frontend-42b883?style=for-the-badge&logo=vue.js" />
  <img src="https://img.shields.io/badge/Python-Backend-3776AB?style=for-the-badge&logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/API-REST-orange?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Responsive-Mobile%20Friendly-success?style=for-the-badge" />
</p>

<p align="center">
Sistema web para busca e visualização de operadoras de saúde com frontend em Vue.js e backend em Python.
</p>

---

# 📌 Sobre o Projeto

Este projeto foi desenvolvido como um **teste técnico** com o objetivo de demonstrar habilidades em:

* ⚡ Desenvolvimento Frontend com **Vue.js**
* 🐍 Desenvolvimento Backend com **Python**
* 🔎 Consumo de API e manipulação de dados
* 🎨 Criação de interfaces responsivas
* 📦 Gerenciamento de estado e experiência do usuário

A aplicação permite pesquisar operadoras de saúde por diferentes parâmetros e visualizar detalhes completos de cada operadora de forma simples e intuitiva.

---

# ✨ Funcionalidades

## 🔍 Busca Inteligente

O usuário pode buscar operadoras utilizando:

* Razão Social
* CNPJ
* Cidade

---

## 📋 Exibição de Resultados

As operadoras encontradas são exibidas em cards/listas contendo:

* Nome Fantasia
* CNPJ
* Cidade / Estado

---

## 🪟 Modal de Detalhes

Ao selecionar uma operadora, um modal exibe informações completas:

* Razão Social
* Nome Fantasia
* CNPJ formatado
* Localização

---

## 🕘 Histórico de Buscas

A aplicação armazena automaticamente as últimas pesquisas realizadas pelo usuário.

Recursos disponíveis:

* Visualizar histórico
* Reutilizar buscas anteriores
* Limpar histórico

---

## 📱 Responsividade

Interface adaptada para:

* 💻 Desktop
* 📱 Smartphones
* 📲 Tablets

---

# 🧰 Tecnologias Utilizadas

| Tecnologia                                                                                                                   | Função                               |
| ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg" width="18"/> **Vue.js**               | Interface Frontend                   |
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" width="18"/> **JavaScript** | Lógica da aplicação                  |
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" width="18"/> **Python**             | Backend/API                          |
| 🌐 **REST API**                                                                                                              | Comunicação entre frontend e backend |
| 🎨 **CSS3**                                                                                                                  | Estilização da interface             |

---

# ⚙️ Fluxo da Aplicação

```mermaid
flowchart TD
    A[🔍 Usuário realiza busca] --> B[🌐 Requisição para API]
    B --> C[🐍 Backend Python]
    C --> D[📦 Processamento dos dados]
    D --> E[📋 Retorno das operadoras]
    E --> F[🖥 Exibição no frontend]
    F --> G[🪟 Modal de detalhes]
```

---

# 🚀 Instalação

## 1️⃣ Clone o repositório

```bash
git clone https://github.com/seu-usuario/nome-do-repositorio.git
```

---

## 2️⃣ Acesse a pasta do projeto

```bash
cd nome-do-repositorio
```

---

# 📦 Instalação do Frontend

## Usando npm

```bash
npm install
```

## Ou usando yarn

```bash
yarn install
```

---

# 🐍 Instalação do Backend

## Acesse a pasta backend

```bash
cd backend
```

## Instale as dependências

```bash
pip install -r requirements.txt
```

---

# ▶️ Executando o Projeto

## Frontend

Execute:

```bash
npm run dev
```

Ou:

```bash
yarn dev
```

---

## Backend

Em outro terminal:

```bash
python server.py
```

---

# 📂 Estrutura do Projeto

```bash
.
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── server.py
│   ├── requirements.txt
│   └── database/
│
└── README.md
```

---

# 🖥 Interface do Sistema

## Funcionalidades da Interface

✔ Campo de busca dinâmica
✔ Lista de operadoras
✔ Modal de detalhes
✔ Histórico de pesquisas
✔ Tratamento de erros
✔ Indicador de carregamento

---

# 🔒 Tratamento de Estados

A aplicação possui tratamento para:

* ⏳ Loading
* ❌ Erros de requisição
* ⚠ Nenhum resultado encontrado
* 🔄 Atualização dinâmica dos dados

---

# 📈 Possíveis Melhorias Futuras

* 🔐 Sistema de autenticação
* 📊 Dashboard administrativo
* ⭐ Favoritar operadoras
* 📄 Exportação de resultados
* 🧠 Busca inteligente com filtros avançados
* ☁ Deploy em nuvem

---

# 🤝 Contribuição

Contribuições são bem-vindas!

1. Faça um Fork
2. Crie uma branch
3. Commit suas alterações
4. Abra um Pull Request

---

# 📄 Licença

Este projeto está sob a licença MIT.

---



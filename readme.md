# Teste - Busca de Operadoras de Saúde

## Descrição

Este projeto foi desenvolvido como um **teste de habilidades** para demonstrar como buscar, exibir e gerenciar informações de operadoras de saúde utilizando **Vue.js** no frontend e um backend simples com **Python**. A aplicação permite que o usuário pesquise operadoras por CNPJ, razão social ou cidade e visualize detalhes sobre cada uma delas. Além disso, possui um histórico de buscas e um modal de detalhes.

### Funcionalidades

- **Busca de Operadoras**: O usuário pode buscar operadoras de saúde pela razão social, CNPJ ou cidade.
- **Exibição de Resultados**: As operadoras encontradas são exibidas em uma lista com informações básicas, como nome fantasia, CNPJ e localização.
- **Modal de Detalhes**: Ao clicar em uma operadora, o usuário pode visualizar mais detalhes (Razão Social, Nome Fantasia, CNPJ e Localização) em um modal.
- **Histórico de Busca**: A aplicação armazena as últimas buscas feitas pelo usuário, facilitando o retorno a pesquisas anteriores. O histórico pode ser visualizado e limpo.
- **Carregamento e Erro**: A aplicação exibe uma mensagem de carregamento enquanto os resultados são recuperados e mostra mensagens de erro caso ocorra algum problema na busca.

## Funcionalidades Implementadas

1. **Busca de Operadoras de Saúde**:
   - O usuário pode realizar buscas utilizando diferentes parâmetros (Razão Social, CNPJ ou Cidade).
   
2. **Modal de Detalhes**:
   - Exibe informações completas sobre a operadora, como Nome Fantasia, CNPJ formatado e localização.

3. **Histórico de Busca**:
   - As buscas anteriores são armazenadas e podem ser acessadas facilmente.
   - O histórico pode ser limpo a qualquer momento.

4. **Responsividade**:
   - A interface foi otimizada para ser utilizada em dispositivos móveis e desktop.

---

## Como Usar

### Pré-requisitos

Para rodar a aplicação localmente, você precisará de:

- **Node.js**: [Baixe e instale o Node.js](https://nodejs.org/)
- **npm** (gerenciador de pacotes do Node.js) ou **yarn**.
- **Python 3.x** (para rodar o backend).
- **pip** (gerenciador de pacotes do Python).

### Instalação

1. Clone o repositório para sua máquina local:

    ```bash
    git clone https://github.com/seu-usuario/nome-do-repositorio.git
    ```

2. Acesse a pasta do projeto:

    ```bash
    cd nome-do-repositorio
    ```

3. Instale as dependências do frontend:

    Usando npm:

    ```bash
    npm install
    ```

    Ou usando yarn:

    ```bash
    yarn install
    ```

4. Acesse a pasta do backend:

    ```bash
    cd backend
    ```

5. Instale as dependências do backend:

    ```bash
    pip install -r requirements.txt
    ```

### Rodando o Projeto

#### Frontend

Para rodar o frontend, execute o comando:

Usando npm:

```bash
npm run dev
```

Em outro terminal, execute o backend:

```bash
python server.py
```


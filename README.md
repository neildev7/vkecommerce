Markdown
# VibeK Store 🛒

O **VibeK Store** é uma aplicação e-commerce full-stack minimalista desenvolvida para a disciplina de programação. O projeto foca em uma arquitetura limpa, separação de responsabilidades (MVC/Repository) e uma interface de usuário premium inspirada em marcas de moda urbana.

## 🚀 Funcionalidades Principais

- **Vitrine Dinâmica:** Listagem de produtos consumida diretamente do banco de dados MySQL.
- **Carrinho de Compras:** Sistema funcional utilizando `localStorage` para persistência no navegador.
- **Autenticação Segura:** Cadastro e Login de usuários com criptografia de senhas (**bcryptjs**).
- **Checkout Inteligente:** Trava de segurança que exige login para finalizar compras.
- **Cálculo de Frete:** Estimativa aleatória de prazo e valor gerada pelo back-end após a compra.
- **Design Responsivo:** Interface moderna, limpa e adaptável a diferentes tamanhos de tela.

## 🛠️ Tecnologias Utilizadas

- **Runtime:** [Node.js](https://nodejs.org/)
- **Framework Web:** [Express](https://expressjs.com/)
- **Banco de Dados:** MySQL
- **Segurança:** Bcryptjs (Hash de senhas)
- **Front-end:** HTML5, CSS3 (Grid e Flexbox) e JavaScript Vanilla

---

## 📋 Pré-requisitos

Antes de começar, você precisará ter instalado em sua máquina:
- [Node.js](https://nodejs.org/)
- [MySQL Server](https://dev.mysql.com/downloads/installer/) (ou XAMPP/WampServer)
- Um editor de código (como o VS Code)

---

## ⚙️ Instalação e Configuração

### 1. Clonar o Repositório
```bash
git clone [https://github.com/seu-usuario/vibek-store.git](https://github.com/seu-usuario/vibek-store.git)
cd vibek-store
2. Configurar o Banco de Dados
Abra o seu cliente MySQL (Workbench, phpMyAdmin ou DBeaver).

Localize o arquivo db.sql na raiz do projeto.

Copie o conteúdo e execute o script. Isso irá criar o banco de dados vibek, as tabelas necessárias e popular a vitrine com 25 produtos iniciais.

3. Configurar a Conexão
Verifique o arquivo config/db.js e certifique-se de que as credenciais do seu MySQL local estão corretas:

JavaScript
const db = mysql.createPool({
    host: 'localhost',
    user: 'seu_usuario',
    password: 'sua_senha',
    database: 'vibek'
});
4. Instalar Dependências
No terminal, dentro da pasta do projeto, execute:

Bash
npm install
🏃 Como Rodar
Para iniciar o servidor, utilize o comando:

Bash
node app.js
O servidor será iniciado na porta 3000.
Acesse no seu navegador: http://localhost:3000

📁 Estrutura de Pastas
Plaintext
vibek-store/
├── config/          # Conexão com o banco de dados
├── controllers/     # Lógica de recebimento de requisições
├── models/          # Definição das classes e entidades
├── public/          # Arquivos estáticos (HTML, CSS, JS do Front)
│   ├── css/         # Estilização Premium
│   ├── img/         # Imagens da marca
│   └── js/          # Lógica de interação do usuário
├── repositories/    # Consultas diretas ao SQL
├── services/        # Regras de negócio e validações
├── routes/          # Definição dos endpoints da API
├── db.sql           # Script de população do banco
└── app.js           # Ponto de entrada do servidor
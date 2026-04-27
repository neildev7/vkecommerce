const formLogin = document.getElementById('form-login');

if (formLogin) {
    formLogin.addEventListener('submit', async (e) => {
        e.preventDefault(); // Evita que a página recarregue

        const email = document.getElementById('email').value;
        const senha = document.getElementById('senha').value;
        const msgErro = document.getElementById('mensagem-erro');

        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, senha })
            });

            const data = await response.json();

            if (response.ok) {
                // Login deu certo! Salva os dados no navegador
                localStorage.setItem('vk_token', data.token);
                localStorage.setItem('vk_usuario', JSON.stringify(data.usuario));
                
                alert('Login bem-sucedido!');
                window.location.href = 'index.html'; // Redireciona para a home
            } else {
                // Mostra o erro retornado pelo back-end (ex: "Senha incorreta")
                msgErro.textContent = data.erro;
            }
        } catch (error) {
            console.error('Erro ao fazer login:', error);
            msgErro.textContent = 'Erro de conexão com o servidor.';
        }
    });
}

const formCadastro = document.getElementById('form-cadastro');

if (formCadastro) {
    formCadastro.addEventListener('submit', async (e) => {
        e.preventDefault();

        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const senha = document.getElementById('senha').value;
        const msgCadastro = document.getElementById('mensagem-cadastro');

        try {
            const response = await fetch('/api/usuarios', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nome, email, senha })
            });

            const data = await response.json();

            if (response.ok) {
                msgCadastro.style.color = "green";
                msgCadastro.textContent = "Cadastro realizado com sucesso! Redirecionando para o login...";
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 2000);
            } else {
                msgCadastro.style.color = "red";
                msgCadastro.textContent = data.erro;
            }
        } catch (error) {
            console.error('Erro no cadastro:', error);
            msgCadastro.style.color = "red";
            msgCadastro.textContent = 'Erro de conexão com o servidor.';
        }
    });
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const router = useRouter();

    const entrar = async (e) => {
        e.preventDefault();

        try {
            const resposta = await fetch(
                'http://localhost:3000/api/usuarios/login',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    credentials: 'include',
                    body: JSON.stringify({
                        email,
                        senha
                    })
                }
            );

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(dados.mensagem);
                return;
            }

            alert('Login realizado com sucesso!');

            if (dados.usuario.tipo === 'ADMINISTRADOR') {
                router.push('/admin');
            } else if (dados.usuario.tipo === 'AGENTE') {
                router.push('/agente');
            } else if (dados.usuario.tipo === 'CLIENTE') {
                router.push('/cliente');
            }

        } catch (erro) {
            alert('Não foi possível conectar ao servidor.');
        }
    };

    return (
        <main>
            <h1>Aluguel de Veículos</h1>
            <h2>Entrar na conta</h2>

            <form onSubmit={entrar}>
                <div>
                    <label>Email</label>
                    <br />
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Digite seu email"
                        required
                    />
                </div>

                <div>
                    <label>Senha</label>
                    <br />
                    <input
                        type="password"
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                        placeholder="Digite sua senha"
                        required
                    />
                </div>

                <button type="submit">Entrar</button>
            </form>

            <section>
                <p>Não tem uma conta?</p>

                <button
                    type="button"
                    onClick={() => router.push('/cadastro')}
                >
                    Cadastre-se
                </button>
            </section>
        </main>
    );
}

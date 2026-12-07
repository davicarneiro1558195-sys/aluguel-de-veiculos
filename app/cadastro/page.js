
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Cadastro() {
    const router = useRouter();

    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [telefone, setTelefone] = useState('');
    const [documento, setDocumento] = useState('');
    const [rg, setRg] = useState('');
    const [endereco, setEndereco] = useState('');
    const [profissao, setProfissao] = useState('');

    const [empregadores, setEmpregadores] = useState([]);

    const adicionarEmpregador = () => {
        if (empregadores.length >= 3) {
            alert('Você pode cadastrar no máximo três empregadores.');
            return;
        }

        setEmpregadores([
            ...empregadores,
            {
                nomeEmpresa: '',
                cnpj: '',
                rendimentoMensal: ''
            }
        ]);
    };

    const atualizarEmpregador = (index, campo, valor) => {
        const listaAtualizada = [...empregadores];

        listaAtualizada[index][campo] = valor;

        setEmpregadores(listaAtualizada);
    };

    const removerEmpregador = (index) => {
        setEmpregadores(
            empregadores.filter((_, i) => i !== index)
        );
    };

    const cadastrar = async (e) => {
        e.preventDefault();

        const listaEmpregadores = empregadores.map(empregador => ({
            ...empregador,
            rendimentoMensal: Number(empregador.rendimentoMensal)
        }));

        for (const empregador of listaEmpregadores) {
            if (
                !empregador.nomeEmpresa.trim() ||
                !empregador.cnpj.trim() ||
                !empregador.rendimentoMensal ||
                empregador.rendimentoMensal <= 0
            ) {
                alert('Preencha corretamente os dados de todos os empregadores.');
                return;
            }
        }

        try {
            const resposta = await fetch(
                'http://localhost:3000/api/usuarios/clientes',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        nome,
                        email,
                        senha,
                        telefone,
                        documento,
                        rg,
                        endereco,
                        profissao,
                        empregadores: listaEmpregadores
                    })
                }
            );

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(dados.mensagem || 'Erro ao cadastrar cliente.');
                return;
            }

            alert('Cadastro realizado com sucesso! Faça login para continuar.');

            router.push('/login');

        } catch (erro) {
            alert('Não foi possível conectar ao servidor.');
        }
    };

    return (
        <main>
            <h1>Cadastro de Cliente</h1>

            <form onSubmit={cadastrar}>
                <h2>Dados pessoais</h2>

                <div>
                    <label>Nome completo</label>
                    <br />
                    <input
                        type="text"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Email</label>
                    <br />
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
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
                        minLength={6}
                        required
                    />
                </div>

                <div>
                    <label>Telefone</label>
                    <br />
                    <input
                        type="tel"
                        value={telefone}
                        onChange={(e) => setTelefone(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>CPF</label>
                    <br />
                    <input
                        type="text"
                        value={documento}
                        onChange={(e) => setDocumento(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>RG</label>
                    <br />
                    <input
                        type="text"
                        value={rg}
                        onChange={(e) => setRg(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Endereço completo</label>
                    <br />
                    <input
                        type="text"
                        value={endereco}
                        onChange={(e) => setEndereco(e.target.value)}
                        placeholder="Rua, número, bairro, cidade e estado"
                        required
                    />
                </div>

                <div>
                    <label>Profissão</label>
                    <br />
                    <input
                        type="text"
                        value={profissao}
                        onChange={(e) => setProfissao(e.target.value)}
                        required
                    />
                </div>

                <h2>Vínculos empregatícios</h2>

                <p>Cadastre até três empregadores, se possuir.</p>

                {empregadores.map((empregador, index) => (
                    <section key={index}>
                        <h3>Empregador {index + 1}</h3>

                        <div>
                            <label>Nome da empresa</label>
                            <br />
                            <input
                                type="text"
                                value={empregador.nomeEmpresa}
                                onChange={(e) =>
                                    atualizarEmpregador(
                                        index,
                                        'nomeEmpresa',
                                        e.target.value
                                    )
                                }
                                required
                            />
                        </div>

                        <div>
                            <label>CNPJ</label>
                            <br />
                            <input
                                type="text"
                                value={empregador.cnpj}
                                onChange={(e) =>
                                    atualizarEmpregador(
                                        index,
                                        'cnpj',
                                        e.target.value
                                    )
                                }
                                required
                            />
                        </div>

                        <div>
                            <label>Rendimento mensal (R$)</label>
                            <br />
                            <input
                                type="number"
                                min="0.01"
                                step="0.01"
                                value={empregador.rendimentoMensal}
                                onChange={(e) =>
                                    atualizarEmpregador(
                                        index,
                                        'rendimentoMensal',
                                        e.target.value
                                    )
                                }
                                required
                            />
                        </div>

                        <button
                            type="button"
                            onClick={() => removerEmpregador(index)}
                        >
                            Remover empregador
                        </button>
                    </section>
                ))}

                {empregadores.length < 3 && (
                    <button
                        type="button"
                        onClick={adicionarEmpregador}
                    >
                        Adicionar empregador
                    </button>
                )}

                <br />
                <br />

                <button type="submit">Cadastrar</button>
            </form>

            <p>Já possui uma conta?</p>

            <button
                type="button"
                onClick={() => router.push('/login')}
            >
                Voltar para o login
            </button>
        </main>
    );
}
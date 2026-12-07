
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function MinhaConta() {
    const [id, setId] = useState(null);

    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [telefone, setTelefone] = useState('');
    const [documento, setDocumento] = useState('');
    const [rg, setRg] = useState('');
    const [endereco, setEndereco] = useState('');
    const [profissao, setProfissao] = useState('');

    const [empregadores, setEmpregadores] = useState([]);

    const [senhaAtual, setSenhaAtual] = useState('');
    const [novaSenha, setNovaSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');

    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        carregarConta();
    }, []);

    const carregarConta = async () => {
        try {
            const respostaMe = await fetch(
                'http://localhost:3000/api/usuarios/me',
                { credentials: 'include' }
            );

            if (!respostaMe.ok) {
                alert('Não foi possível identificar sua conta.');
                return;
            }

            const usuarioLogado = await respostaMe.json();
            setId(usuarioLogado.id);

            const resposta = await fetch(
                `http://localhost:3000/api/usuarios/clientes/${usuarioLogado.id}`,
                { credentials: 'include' }
            );

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(dados.mensagem || 'Não foi possível carregar sua conta.');
                return;
            }

            const usuario = dados.usuario || dados;

            setNome(usuario.nome || '');
            setEmail(usuario.email || '');
            setTelefone(usuario.telefone || '');
            setDocumento(usuario.documento || '');
            setRg(usuario.rg || '');
            setEndereco(usuario.endereco || '');
            setProfissao(usuario.profissao || '');
            setEmpregadores(usuario.empregadores || []);

        } catch (erro) {
            alert('Erro ao conectar com o servidor.');
        } finally {
            setCarregando(false);
        }
    };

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
        listaAtualizada[index] = {
            ...listaAtualizada[index],
            [campo]: valor
        };

        setEmpregadores(listaAtualizada);
    };

    const removerEmpregador = (index) => {
        setEmpregadores(
            empregadores.filter((_, i) => i !== index)
        );
    };

    const salvar = async (e) => {
        e.preventDefault();

        if (novaSenha && !senhaAtual) {
            alert('Informe sua senha atual.');
            return;
        }

        if (novaSenha !== confirmarSenha) {
            alert('A confirmação da nova senha está diferente.');
            return;
        }

        if (novaSenha && novaSenha.length < 6) {
            alert('A nova senha deve ter pelo menos 6 caracteres.');
            return;
        }

        for (const empregador of empregadores) {
            if (
                !empregador.nomeEmpresa?.trim() ||
                !empregador.cnpj?.trim() ||
                !Number(empregador.rendimentoMensal) ||
                Number(empregador.rendimentoMensal) <= 0
            ) {
                alert('Preencha corretamente os dados de todos os empregadores.');
                return;
            }
        }

        const dadosAtualizacao = {
            nome,
            email,
            telefone,
            documento,
            rg,
            endereco,
            profissao,
            empregadores: empregadores.map(empregador => ({
                ...empregador,
                rendimentoMensal: Number(empregador.rendimentoMensal)
            }))
        };

        if (novaSenha) {
            dadosAtualizacao.senhaAtual = senhaAtual;
            dadosAtualizacao.novaSenha = novaSenha;
            dadosAtualizacao.confirmarSenha = confirmarSenha;
        }

        try {
            const resposta = await fetch(
                `http://localhost:3000/api/usuarios/clientes/${id}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    credentials: 'include',
                    body: JSON.stringify(dadosAtualizacao)
                }
            );

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(dados.mensagem || 'Erro ao atualizar conta.');
                return;
            }

            alert('Conta atualizada com sucesso!');

            setSenhaAtual('');
            setNovaSenha('');
            setConfirmarSenha('');

        } catch (erro) {
            alert('Erro ao conectar com o servidor.');
        }
    };

    if (carregando) {
        return <p>Carregando conta...</p>;
    }

    return (
        <main>
            <h1>Minha conta</h1>

            <Link href="/cliente">
                Voltar ao painel
            </Link>

            <form onSubmit={salvar}>
                <h2>Dados pessoais</h2>

                <div>
                    <label>Nome completo</label>
                    <br />
                    <input
                        type="text"
                        value={nome}
                        onChange={e => setNome(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Email</label>
                    <br />
                    <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Telefone</label>
                    <br />
                    <input
                        type="tel"
                        value={telefone}
                        onChange={e => setTelefone(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>CPF</label>
                    <br />
                    <input
                        type="text"
                        value={documento}
                        onChange={e => setDocumento(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>RG</label>
                    <br />
                    <input
                        type="text"
                        value={rg}
                        onChange={e => setRg(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Endereço completo</label>
                    <br />
                    <input
                        type="text"
                        value={endereco}
                        onChange={e => setEndereco(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Profissão</label>
                    <br />
                    <input
                        type="text"
                        value={profissao}
                        onChange={e => setProfissao(e.target.value)}
                        required
                    />
                </div>

                <h2>Vínculos empregatícios</h2>

                {empregadores.map((empregador, index) => (
                    <section key={index}>
                        <h3>Empregador {index + 1}</h3>

                        <div>
                            <label>Nome da empresa</label>
                            <br />
                            <input
                                type="text"
                                value={empregador.nomeEmpresa || ''}
                                onChange={e =>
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
                                value={empregador.cnpj || ''}
                                onChange={e =>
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
                                value={empregador.rendimentoMensal ?? ''}
                                onChange={e =>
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

                <h2>Alterar senha</h2>

                <p>
                    Preencha os campos abaixo somente se desejar
                    alterar sua senha.
                </p>

                <div>
                    <label>Senha atual</label>
                    <br />
                    <input
                        type="password"
                        value={senhaAtual}
                        onChange={e => setSenhaAtual(e.target.value)}
                        autoComplete="current-password"
                    />
                </div>

                <div>
                    <label>Nova senha</label>
                    <br />
                    <input
                        type="password"
                        value={novaSenha}
                        onChange={e => setNovaSenha(e.target.value)}
                        minLength={6}
                        autoComplete="new-password"
                    />
                </div>

                <div>
                    <label>Confirmar nova senha</label>
                    <br />
                    <input
                        type="password"
                        value={confirmarSenha}
                        onChange={e => setConfirmarSenha(e.target.value)}
                        autoComplete="new-password"
                    />
                </div>

                <button type="submit">
                    Salvar alterações
                </button>
            </form>
        </main>
    );
}

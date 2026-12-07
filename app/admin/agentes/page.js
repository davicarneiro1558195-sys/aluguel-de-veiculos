
'use client';

import { useEffect, useState } from 'react';
import CardAgente from '../CardAgente';

export default function GerenciarAgentes() {
    const [agentes, setAgentes] = useState([]);
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [telefone, setTelefone] = useState('');
    const [documento, setDocumento] = useState('');
    const [tipoAgente, setTipoAgente] = useState('EMPRESA');
    const [agenteEditando, setAgenteEditando] = useState(null);

    const carregarAgentes = async () => {
        try {
            const resposta = await fetch(
                'http://localhost:3000/api/usuarios',
                { credentials: 'include' }
            );

            if (!resposta.ok) {
                alert('Não foi possível carregar os agentes.');
                return;
            }

            const dados = await resposta.json();

            setAgentes(
                dados.filter(usuario => usuario.tipo === 'AGENTE')
            );
        } catch (erro) {
            alert('Erro ao conectar com o servidor.');
        }
    };

    useEffect(() => {
        carregarAgentes();
    }, []);

    const limparFormulario = () => {
        setNome('');
        setEmail('');
        setSenha('');
        setTelefone('');
        setDocumento('');
        setTipoAgente('EMPRESA');
        setAgenteEditando(null);
    };

    const cadastrarOuAtualizar = async (e) => {
        e.preventDefault();

        const dadosAgente = {
            nome,
            email,
            telefone,
            documento,
            tipoAgente
        };

        if (senha) {
            dadosAgente.senha = senha;
        }

        const editando = agenteEditando !== null;

        try {
            const resposta = await fetch(
                editando
                    ? `http://localhost:3000/api/usuarios/agentes/${agenteEditando.id}`
                    : 'http://localhost:3000/api/usuarios/agentes',
                {
                    method: editando ? 'PUT' : 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    credentials: 'include',
                    body: JSON.stringify(dadosAgente)
                }
            );

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(dados.mensagem || 'Não foi possível salvar o agente.');
                return;
            }

            alert(
                editando
                    ? 'Agente atualizado com sucesso!'
                    : 'Agente cadastrado com sucesso!'
            );

            limparFormulario();
            carregarAgentes();

        } catch (erro) {
            alert('Erro ao conectar com o servidor.');
        }
    };

    const editar = (agente) => {
        setAgenteEditando(agente);
        setNome(agente.nome);
        setEmail(agente.email);
        setSenha('');
        setTelefone(agente.telefone);
        setDocumento(agente.documento);
        setTipoAgente(agente.tipoAgente);
    };

    const excluir = async (id) => {
        const confirmar = window.confirm(
            'Tem certeza que deseja excluir este agente?'
        );

        if (!confirmar) return;

        try {
            const resposta = await fetch(
                `http://localhost:3000/api/usuarios/agentes/${id}`,
                {
                    method: 'DELETE',
                    credentials: 'include'
                }
            );

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(dados.mensagem || 'Erro ao excluir agente.');
                return;
            }

            alert('Agente excluído com sucesso!');

            if (agenteEditando?.id === id) {
                limparFormulario();
            }

            carregarAgentes();

        } catch (erro) {
            alert('Erro ao conectar com o servidor.');
        }
    };

    return (
        <main>
            <h1>Gerenciamento de Agentes</h1>

            <h2>
                {agenteEditando ? 'Editar agente' : 'Cadastrar agente'}
            </h2>

            <form onSubmit={cadastrarOuAtualizar}>
                <label>Nome</label><br />
                <input
                    value={nome}
                    onChange={e => setNome(e.target.value)}
                    required
                /><br />

                <label>Email</label><br />
                <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                /><br />

                <label>
                    {agenteEditando
                        ? 'Nova senha (deixe em branco para manter)'
                        : 'Senha'}
                </label><br />
                <input
                    type="password"
                    value={senha}
                    onChange={e => setSenha(e.target.value)}
                    required={!agenteEditando}
                /><br />

                <label>Telefone</label><br />
                <input
                    value={telefone}
                    onChange={e => setTelefone(e.target.value)}
                    required
                /><br />

                <label>Documento</label><br />
                <input
                    value={documento}
                    onChange={e => setDocumento(e.target.value)}
                    required
                /><br />

                <label>Tipo de agente</label><br />
                <select
                    value={tipoAgente}
                    onChange={e => setTipoAgente(e.target.value)}
                >
                    <option value="EMPRESA">Empresa</option>
                    <option value="BANCO">Banco</option>
                </select><br /><br />

                <button type="submit">
                    {agenteEditando ? 'Salvar alterações' : 'Cadastrar agente'}
                </button>

                {agenteEditando && (
                    <button type="button" onClick={limparFormulario}>
                        Cancelar edição
                    </button>
                )}
            </form>

            <hr />

            <h2>Agentes cadastrados</h2>

            {agentes.length === 0 ? (
                <p>Nenhum agente cadastrado.</p>
            ) : (
                agentes.map(agente => (
                    <CardAgente
                        key={agente.id}
                        agente={agente}
                        onEditar={editar}
                        onExcluir={excluir}
                    />
                ))
            )}
        </main>
    );
}

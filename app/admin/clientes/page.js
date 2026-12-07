
'use client';

import { useEffect, useState } from 'react';
import CardCliente from '../CardCliente';

export default function GerenciarClientes() {
    const [clientes, setClientes] = useState([]);
    const [clienteEditando, setClienteEditando] = useState(null);

    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [telefone, setTelefone] = useState('');
    const [documento, setDocumento] = useState('');

    const carregarClientes = async () => {
        try {
            const resposta = await fetch(
                'http://localhost:3000/api/usuarios',
                { credentials: 'include' }
            );

            if (!resposta.ok) {
                alert('Não foi possível carregar os clientes.');
                return;
            }

            const dados = await resposta.json();

            setClientes(
                dados.filter(usuario => usuario.tipo === 'CLIENTE')
            );
        } catch (erro) {
            alert('Erro ao conectar com o servidor.');
        }
    };

    useEffect(() => {
        carregarClientes();
    }, []);

    const editar = (cliente) => {
        setClienteEditando(cliente);
        setNome(cliente.nome);
        setEmail(cliente.email);
        setTelefone(cliente.telefone);
        setDocumento(cliente.documento);
    };

    const cancelarEdicao = () => {
        setClienteEditando(null);
        setNome('');
        setEmail('');
        setTelefone('');
        setDocumento('');
    };

    const salvar = async (e) => {
        e.preventDefault();

        try {
            const resposta = await fetch(
                `http://localhost:3000/api/usuarios/clientes/${clienteEditando.id}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    credentials: 'include',
                    body: JSON.stringify({
                        nome,
                        email,
                        telefone,
                        documento
                    })
                }
            );

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(dados.mensagem || 'Erro ao atualizar cliente.');
                return;
            }

            alert('Cliente atualizado com sucesso!');
            cancelarEdicao();
            carregarClientes();

        } catch (erro) {
            alert('Erro ao conectar com o servidor.');
        }
    };

    const excluir = async (id) => {
        const confirmar = window.confirm(
            'Tem certeza que deseja excluir este cliente?'
        );

        if (!confirmar) return;

        try {
            const resposta = await fetch(
                `http://localhost:3000/api/usuarios/clientes/${id}`,
                {
                    method: 'DELETE',
                    credentials: 'include'
                }
            );

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(dados.mensagem || 'Erro ao excluir cliente.');
                return;
            }

            alert('Cliente excluído com sucesso!');

            if (clienteEditando?.id === id) {
                cancelarEdicao();
            }

            carregarClientes();

        } catch (erro) {
            alert('Erro ao conectar com o servidor.');
        }
    };

    return (
        <main>
            <h1>Gerenciamento de Clientes</h1>

            {clienteEditando && (
                <>
                    <h2>Editar cliente</h2>

                    <form onSubmit={salvar}>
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
                        /><br /><br />

                        <button type="submit">Salvar alterações</button>

                        <button type="button" onClick={cancelarEdicao}>
                            Cancelar
                        </button>
                    </form>

                    <hr />
                </>
            )}

            <h2>Clientes cadastrados</h2>

            {clientes.length === 0 ? (
                <p>Nenhum cliente cadastrado.</p>
            ) : (
                clientes.map(cliente => (
                    <CardCliente
                        key={cliente.id}
                        cliente={cliente}
                        onEditar={editar}
                        onExcluir={excluir}
                    />
                ))
            )}
        </main>
    );
}

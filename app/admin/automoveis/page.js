
'use client';

import { useEffect, useState } from 'react';
import CardAutomovel from '../CardAutomovel';

export default function Automoveis() {
    const [automoveis, setAutomoveis] = useState([]);
    const [marca, setMarca] = useState('');
    const [modelo, setModelo] = useState('');
    const [ano, setAno] = useState('');
    const [placa, setPlaca] = useState('');
    const [valorDiaria, setValorDiaria] = useState('');

    const [proprietarioTipo, setProprietarioTipo] = useState('EMPRESA');
    const [proprietarioId, setProprietarioId] = useState('');
    const [proprietarioNome, setProprietarioNome] = useState('');

    const [editando, setEditando] = useState(null);

    const carregarAutomoveis = async () => {
        const resposta = await fetch('http://localhost:3000/api/automoveis', {
            credentials: 'include'
        });

        if (resposta.ok) {
            const dados = await resposta.json();
            setAutomoveis(dados);
        }
    };

    useEffect(() => {
        carregarAutomoveis();
    }, []);

    const salvar = async (e) => {
        e.preventDefault();

        const automovel = {
            marca,
            modelo,
            ano: Number(ano),
            placa,
            valorDiaria: Number(valorDiaria),
            proprietarioTipo,
            proprietarioId: Number(proprietarioId),
            proprietarioNome,
            situacao: 'DISPONIVEL'
        };

        const resposta = await fetch(
            editando
                ? `http://localhost:3000/api/automoveis/${editando}`
                : 'http://localhost:3000/api/automoveis',
            {
                method: editando ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(automovel)
            }
        );

        const dados = await resposta.json();

        if (!resposta.ok) {
            alert(dados.mensagem || 'Erro ao salvar automóvel.');
            return;
        }

        alert('Automóvel salvo com sucesso!');
        limparFormulario();
        carregarAutomoveis();
    };

    const editar = (automovel) => {
        setEditando(automovel.id);
        setMarca(automovel.marca);
        setModelo(automovel.modelo);
        setAno(automovel.ano);
        setPlaca(automovel.placa);
        setValorDiaria(automovel.valorDiaria);

        setProprietarioTipo(automovel.proprietarioTipo || 'EMPRESA');
        setProprietarioId(automovel.proprietarioId || '');
        setProprietarioNome(automovel.proprietarioNome || '');
    };

    const excluir = async (id) => {
        if (!confirm('Deseja realmente excluir este automóvel?')) return;

        const resposta = await fetch(
            `http://localhost:3000/api/automoveis/${id}`,
            {
                method: 'DELETE',
                credentials: 'include'
            }
        );

        if (!resposta.ok) {
            alert('Erro ao excluir automóvel.');
            return;
        }

        carregarAutomoveis();
    };

    const limparFormulario = () => {
        setMarca('');
        setModelo('');
        setAno('');
        setPlaca('');
        setValorDiaria('');
        setProprietarioTipo('EMPRESA');
        setProprietarioId('');
        setProprietarioNome('');
        setEditando(null);
    };

    return (
        <main>
            <h1>Gerenciamento de Automóveis</h1>

            <h2>{editando ? 'Editar automóvel' : 'Cadastrar automóvel'}</h2>

            <form onSubmit={salvar}>
                <label>Marca</label><br />
                <input
                    value={marca}
                    onChange={e => setMarca(e.target.value)}
                    required
                /><br />

                <label>Modelo</label><br />
                <input
                    value={modelo}
                    onChange={e => setModelo(e.target.value)}
                    required
                /><br />

                <label>Ano</label><br />
                <input
                    type="number"
                    value={ano}
                    onChange={e => setAno(e.target.value)}
                    required
                /><br />

                <label>Placa</label><br />
                <input
                    value={placa}
                    onChange={e => setPlaca(e.target.value)}
                    required
                /><br />

                <label>Valor da diária</label><br />
                <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={valorDiaria}
                    onChange={e => setValorDiaria(e.target.value)}
                    required
                /><br />

                <h3>Proprietário do automóvel</h3>

                <label>Tipo de proprietário</label><br />
                <select
                    value={proprietarioTipo}
                    onChange={e => setProprietarioTipo(e.target.value)}
                    required
                >
                    <option value="CLIENTE">Cliente</option>
                    <option value="EMPRESA">Empresa</option>
                    <option value="BANCO">Banco</option>
                </select><br />

                <label>ID do proprietário</label><br />
                <input
                    type="number"
                    min="1"
                    value={proprietarioId}
                    onChange={e => setProprietarioId(e.target.value)}
                    required
                /><br />

                <label>Nome do proprietário</label><br />
                <input
                    value={proprietarioNome}
                    onChange={e => setProprietarioNome(e.target.value)}
                    required
                /><br /><br />

                <button type="submit">
                    {editando ? 'Salvar alterações' : 'Cadastrar automóvel'}
                </button>

                {editando && (
                    <button type="button" onClick={limparFormulario}>
                        Cancelar edição
                    </button>
                )}
            </form>

            <hr />

            <h2>Automóveis cadastrados</h2>

            {automoveis.map(automovel => (
                <CardAutomovel
                    key={automovel.id}
                    automovel={automovel}
                    onEditar={editar}
                    onExcluir={excluir}
                />
            ))}
        </main>
    );
}

'use client';

import { useEffect, useState } from 'react';
import CardPedido from '../CardPedido';

export default function GerenciarPedidos() {
    const [pedidos, setPedidos] = useState([]);
    const [justificativas, setJustificativas] = useState({});

    const carregarPedidos = async () => {
        try {
            const resposta = await fetch(
                'http://localhost:3000/api/pedidos',
                { credentials: 'include' }
            );

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(dados.mensagem || 'Erro ao carregar pedidos.');
                return;
            }

            setPedidos(dados);

        } catch (erro) {
            alert('Erro ao conectar com o servidor.');
        }
    };

    useEffect(() => {
        carregarPedidos();
    }, []);

    const assumirPedido = async (pedidoId) => {
        try {
            const resposta = await fetch(
                `http://localhost:3000/api/pedidos/${pedidoId}/assumir`,
                {
                    method: 'PATCH',
                    credentials: 'include'
                }
            );

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(dados.mensagem || 'Erro ao assumir pedido.');
                carregarPedidos();
                return;
            }

            alert(dados.mensagem);
            carregarPedidos();

        } catch (erro) {
            alert('Erro ao conectar com o servidor.');
        }
    };

    const decidirPedido = async (pedidoId, decisao) => {
        const justificativa = justificativas[pedidoId] || '';

        if (decisao === 'reprovar' && !justificativa.trim()) {
            alert('Informe a justificativa da reprovação.');
            return;
        }

        try {
            const resposta = await fetch(
                `http://localhost:3000/api/pedidos/${pedidoId}/${decisao}`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    credentials: 'include',
                    body: JSON.stringify({ justificativa })
                }
            );

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(dados.mensagem || 'Erro ao atualizar pedido.');
                return;
            }

            alert(dados.mensagem);

            setJustificativas({
                ...justificativas,
                [pedidoId]: ''
            });

            carregarPedidos();

        } catch (erro) {
            alert('Erro ao conectar com o servidor.');
        }
    };

    const alterarJustificativa = (pedidoId, valor) => {
        setJustificativas({
            ...justificativas,
            [pedidoId]: valor
        });
    };

    return (
        <main>
            <h1>Gerenciamento de Pedidos</h1>

            {pedidos.length === 0 ? (
                <p>Nenhum pedido disponível.</p>
            ) : (
                <section>
                    {pedidos.map(pedido => (
                        <CardPedido
                            key={pedido.id}
                            pedido={pedido}
                            justificativa={justificativas[pedido.id] || ''}
                            onJustificativaChange={alterarJustificativa}
                            onAssumir={assumirPedido}
                            onDecidir={decidirPedido}
                        />
                    ))}
                </section>
            )}
        </main>
    );
}
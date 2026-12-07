
'use client';

import { useEffect, useState } from 'react';
import CardMeuPedido from '../../CardMeuPedido';

export default function MeusPedidos() {
    const [pedidos, setPedidos] = useState([]);
    const [carregando, setCarregando] = useState(true);

    const carregarPedidos = async () => {
        try {
            const resposta = await fetch(
                'http://localhost:3000/api/pedidos/meus-pedidos',
                { credentials: 'include' }
            );

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(dados.mensagem || 'Erro ao carregar seus pedidos.');
                return;
            }

            setPedidos(dados);

        } catch (erro) {
            alert('Erro ao conectar com o servidor.');
        } finally {
            setCarregando(false);
        }
    };

    useEffect(() => {
        carregarPedidos();
    }, []);

    const cancelarPedido = async (pedidoId) => {
        const confirmar = window.confirm(
            'Tem certeza de que deseja cancelar este pedido?'
        );

        if (!confirmar) return;

        try {
            const resposta = await fetch(
                `http://localhost:3000/api/pedidos/${pedidoId}/cancelar`,
                {
                    method: 'PATCH',
                    credentials: 'include'
                }
            );

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(dados.mensagem || 'Erro ao cancelar pedido.');
                return;
            }

            alert(dados.mensagem);
            carregarPedidos();

        } catch (erro) {
            alert('Erro ao conectar com o servidor.');
        }
    };

    return (
        <main>
            <h1>Meus Pedidos</h1>

            {carregando ? (
                <p>Carregando pedidos...</p>
            ) : pedidos.length === 0 ? (
                <p>Você ainda não realizou nenhum pedido de aluguel.</p>
            ) : (
                <section>
                    {pedidos.map(pedido => (
                        <CardMeuPedido
                            key={pedido.id}
                            pedido={pedido}
                            onCancelar={cancelarPedido}
                        />
                    ))}
                </section>
            )}
        </main>
    );
}


'use client';

import { useEffect, useState } from 'react';
import CardMeuPedido from '../CardMeusPedido';
import Link from 'next/link';

export default function MeusPedidos() {
    const [pedidos, setPedidos] = useState([]);
    const [carregando, setCarregando] = useState(true);

    const carregarPedidos = async () => {
        try {
            const resposta = await fetch(
                'http://localhost:3000/api/pedidos/meus-pedidos',
                { credentials: 'include' }
            );

            if (!resposta.ok) {
                alert('Não foi possível carregar seus pedidos.');
                return;
            }

            const dados = await resposta.json();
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

    const cancelarPedido = async (id) => {
        if (!window.confirm('Tem certeza que deseja cancelar este pedido?')) {
            return;
        }

        try {
            const resposta = await fetch(
                `http://localhost:3000/api/pedidos/${id}/cancelar`,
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

            alert('Pedido cancelado com sucesso!');
            carregarPedidos();

        } catch (erro) {
            alert('Erro ao conectar com o servidor.');
        }
    };

    const confirmarPedido = async (id) => {
        if (!window.confirm('Deseja confirmar este aluguel?')) {
            return;
        }

        try {
            const resposta = await fetch(
                `http://localhost:3000/api/pedidos/${id}/confirmar`,
                {
                    method: 'PATCH',
                    credentials: 'include'
                }
            );

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(dados.mensagem || 'Erro ao confirmar aluguel.');
                carregarPedidos();
                return;
            }

            alert('Aluguel confirmado com sucesso!');
            carregarPedidos();

        } catch (erro) {
            alert('Erro ao conectar com o servidor.');
        }
    };

    if (carregando) {
        return <p>Carregando pedidos...</p>;
    }

    return (
        <main>
            <h1>Meus pedidos</h1>

            <Link href="/cliente">
                Voltar ao painel
            </Link>

            {pedidos.length === 0 ? (
                <p>Você ainda não possui pedidos.</p>
            ) : (
                pedidos.map(pedido => (
                    <div key={pedido.id}>
                        <CardMeuPedido
                            pedido={pedido}
                            onCancelar={cancelarPedido}
                        />

                        {pedido.situacao === 'AGUARDANDO_CONFIRMACAO' && (
                            <button onClick={() => confirmarPedido(pedido.id)}>
                                Confirmar aluguel
                            </button>
                        )}
                    </div>
                ))
            )}
        </main>
    );
}

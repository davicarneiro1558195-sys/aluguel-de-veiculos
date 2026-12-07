'use client';

import { useEffect, useState } from 'react';
import CardAutomovel from '../CardAutomovel';

export default function AutomoveisCliente() {
    const [automoveis, setAutomoveis] = useState([]);
    const [carregando, setCarregando] = useState(true);

    const carregarAutomoveis = async () => {
        try {
            const resposta = await fetch(
                'http://localhost:3000/api/automoveis',
                {
                    credentials: 'include'
                }
            );

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(dados.mensagem || 'Erro ao carregar automóveis.');
                return;
            }

            setAutomoveis(
                dados.filter(
                    automovel => automovel.situacao === 'DISPONIVEL'
                )
            );

        } catch (erro) {
            alert('Erro ao conectar com o servidor.');
        } finally {
            setCarregando(false);
        }
    };

    useEffect(() => {
        carregarAutomoveis();
    }, []);

    return (
        <main>
            <h1>Automóveis disponíveis</h1>

            {carregando ? (
                <p>Carregando automóveis...</p>
            ) : automoveis.length === 0 ? (
                <p>Nenhum automóvel disponível no momento.</p>
            ) : (
                <section>
                    {automoveis.map(automovel => (
                        <CardAutomovel
                            key={automovel.id}
                            automovel={automovel}
                        />
                    ))}
                </section>
            )}
        </main>
    );
}
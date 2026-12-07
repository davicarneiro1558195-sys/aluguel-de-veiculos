
'use client';

import { useState } from 'react';

export default function CardAutomovel({ automovel }) {
    const [dataRetirada, setDataRetirada] = useState('');
    const [dataDevolucao, setDataDevolucao] = useState('');

    const solicitarAluguel = async () => {
        if (!dataRetirada || !dataDevolucao) {
            alert('Informe as datas de retirada e devolução.');
            return;
        }

        try {
            const resposta = await fetch(
                'http://localhost:3000/api/pedidos',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    credentials: 'include',
                    body: JSON.stringify({
                        automovelId: automovel.id,
                        dataRetirada,
                        dataDevolucao
                    })
                }
            );

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(dados.mensagem || 'Erro ao solicitar aluguel.');
                return;
            }

            alert(dados.mensagem);

            setDataRetirada('');
            setDataDevolucao('');

        } catch (erro) {
            alert('Erro ao conectar com o servidor.');
        }
    };

    return (
        <article>
            <h2>
                {automovel.marca} {automovel.modelo}
            </h2>

            <p>ID: {automovel.id}</p>
            <p>Ano: {automovel.ano}</p>

            <p>
                Valor da diária: R$ {Number(automovel.valorDiaria).toFixed(2)}
            </p>

            <p>Situação: {automovel.situacao}</p>

            <section>
                <h3>Solicitar aluguel</h3>

                <label>Data de retirada:</label>
                <input
                    type="date"
                    value={dataRetirada}
                    onChange={e => setDataRetirada(e.target.value)}
                />

                <label>Data de devolução:</label>
                <input
                    type="date"
                    value={dataDevolucao}
                    onChange={e => setDataDevolucao(e.target.value)}
                />

                <button onClick={solicitarAluguel}>
                    Solicitar aluguel
                </button>
            </section>
        </article>
    );
}

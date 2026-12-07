
'use client';

export default function CardMeuPedido({ pedido, onCancelar }) {
    const situacoes = {
        PENDENTE: 'Aguardando análise',
        EM_ANALISE: 'Em análise',
        APROVADO: 'Aprovado',
        REPROVADO: 'Reprovado',
        AGUARDANDO_CONFIRMACAO: 'Aguardando confirmação',
        CONFIRMADO: 'Confirmado',
        CANCELADO: 'Cancelado',
        CONCLUIDO: 'Concluído'
    };

    const podeCancelar = [
        'PENDENTE',
        'EM_ANALISE',
        'AGUARDANDO_CONFIRMACAO'
    ].includes(pedido.situacao);

    return (
        <article>
            <h2>Pedido #{pedido.id}</h2>

            <p>Automóvel: {pedido.automovelId}</p>

            <p>
                Retirada:{' '}
                {new Date(pedido.dataRetirada).toLocaleDateString('pt-BR')}
            </p>

            <p>
                Devolução:{' '}
                {new Date(pedido.dataDevolucao).toLocaleDateString('pt-BR')}
            </p>

            <p>
                Valor total: R$ {Number(pedido.valorTotal).toFixed(2)}
            </p>

            <p>
                Situação: {situacoes[pedido.situacao] || pedido.situacao}
            </p>

            {podeCancelar && (
                <button onClick={() => onCancelar(pedido.id)}>
                    Cancelar pedido
                </button>
            )}
        </article>
    );
}

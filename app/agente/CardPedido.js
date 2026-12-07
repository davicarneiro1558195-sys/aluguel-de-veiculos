'use client';

export default function CardPedido({
    pedido,
    justificativa,
    onJustificativaChange,
    onAssumir,
    onDecidir
}) {
    return (
        <article>
            <h2>Pedido #{pedido.id}</h2>

            <p>Cliente: {pedido.clienteId}</p>
            <p>Automóvel: {pedido.automovelId}</p>

            <p>
                Retirada: {new Date(pedido.dataRetirada).toLocaleDateString('pt-BR')}
            </p>

            <p>
                Devolução: {new Date(pedido.dataDevolucao).toLocaleDateString('pt-BR')}
            </p>

            <p>
                Valor total: R$ {Number(pedido.valorTotal).toFixed(2)}
            </p>

            <p>Situação: {pedido.situacao}</p>

            {pedido.situacao === 'PENDENTE' && (
                <button onClick={() => onAssumir(pedido.id)}>
                    Assumir pedido
                </button>
            )}

            {pedido.situacao === 'EM_ANALISE' && (
                <section>
                    <textarea
                        placeholder="Justificativa da reprovação"
                        value={justificativa}
                        onChange={e => onJustificativaChange(pedido.id, e.target.value)}
                    />

                    <button onClick={() => onDecidir(pedido.id, 'aprovar')}>
                        Aprovar pedido
                    </button>

                    <button onClick={() => onDecidir(pedido.id, 'reprovar')}>
                        Reprovar pedido
                    </button>
                </section>
            )}
        </article>
    );
}
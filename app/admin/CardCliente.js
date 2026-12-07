
export default function CardCliente({ cliente, onExcluir }) {
    return (
        <article>
            <h3>{cliente.nome}</h3>

            <p>ID: {cliente.id}</p>
            <p>Email: {cliente.email}</p>
            <p>Telefone: {cliente.telefone}</p>
            <p>Documento: {cliente.documento}</p>

            <button onClick={() => onExcluir(cliente.id)}>
                Excluir cliente
            </button>
        </article>
    );
}


export default function CardAgente({ agente, onEditar, onExcluir }) {
    return (
        <article>
            <h3>{agente.nome}</h3>

            <p>ID: {agente.id}</p>
            <p>Email: {agente.email}</p>
            <p>Telefone: {agente.telefone}</p>
            <p>Documento: {agente.documento}</p>
            <p>Tipo: {agente.tipoAgente}</p>

            <button onClick={() => onEditar(agente)}>
                Editar
            </button>

            <button onClick={() => onExcluir(agente.id)}>
                Excluir
            </button>
        </article>
    );
}

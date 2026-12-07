
export default function CardAutomovel({ automovel, onEditar, onExcluir }) {
    const tiposProprietario = {
        CLIENTE: 'Cliente',
        EMPRESA: 'Empresa',
        BANCO: 'Banco'
    };

    return (
        <article>
            <h3>{automovel.marca} {automovel.modelo}</h3>

            <p>ID: {automovel.id}</p>
            <p>Ano: {automovel.ano}</p>
            <p>Placa: {automovel.placa}</p>
            <p>Diária: R$ {Number(automovel.valorDiaria).toFixed(2)}</p>
            <p>Situação: {automovel.situacao}</p>

            <h4>Proprietário</h4>
            <p>Tipo: {tiposProprietario[automovel.proprietarioTipo] || 'Não informado'}</p>
            <p>ID: {automovel.proprietarioId || 'Não informado'}</p>
            <p>Nome: {automovel.proprietarioNome || 'Não informado'}</p>

            <button onClick={() => onEditar(automovel)}>
                Editar
            </button>

            <button onClick={() => onExcluir(automovel.id)}>
                Excluir
            </button>
        </article>
    );
}

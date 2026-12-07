
import Link from 'next/link';
import Logout from '../components/Logout';

export default function PainelCliente() {
    return (
        <main>
            <h1>Painel do Cliente</h1>

            <p>Bem-vindo ao sistema de aluguel de automóveis.</p>

            <Logout />

            <section>
                <h2>Meu espaço</h2>

                <Link href="/cliente/automoveis">
                    <button>Consultar automóveis</button>
                </Link>

                <Link href="/cliente/meusPedidos">
                    <button>Meus pedidos</button>
                </Link>

                <Link href="/cliente/minhaConta">
                    <button>Minha conta</button>
                </Link>
            </section>
        </main>
    );
}

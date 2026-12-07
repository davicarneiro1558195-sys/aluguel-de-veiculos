
import Link from 'next/link';
import Logout from '../components/Logout';

export default function PainelAgente() {
    return (
        <main>
            <h1>Painel do Agente</h1>

            <p>Bem-vindo ao painel do agente.</p>

            <Logout />

            <section>
                <h2>Gerenciamento</h2>

                <Link href="/agente/pedidos">
                    <button>Gerenciar pedidos</button>
                </Link>
            </section>
        </main>
    );
}

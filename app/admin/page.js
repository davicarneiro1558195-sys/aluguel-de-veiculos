
import Link from 'next/link';
import Logout from '../components/Logout';

export default function PainelAdministrador() {
    return (
        <main>
            <h1>Painel do Administrador</h1>
            <p>Bem-vindo ao sistema de aluguel de automóveis.</p>

            <Logout />

            <h2>Gerenciamento do sistema</h2>

            <nav>
                <ul>
                    <li>
                        <Link href="/admin/automoveis">
                            Gerenciar automóveis
                        </Link>
                    </li>
                    <li>
                        <Link href="/admin/agentes">
                            Gerenciar agentes
                        </Link>
                    </li>
                    <li>
                        <Link href="/admin/clientes">
                            Gerenciar clientes
                        </Link>
                    </li>
                </ul>
            </nav>
        </main>
    );
}

'use client';

import { useRouter } from 'next/navigation';

export default function Logout() {
    const router = useRouter();

    const sair = async () => {
        try {
            await fetch('http://localhost:3000/api/usuarios/logout', {
                method: 'POST',
                credentials: 'include'
            });

            router.push('/login');
            router.refresh();

        } catch (erro) {
            alert('Não foi possível sair da conta.');
        }
    };

    return (
        <button onClick={sair}>
            Sair
        </button>
    );
}
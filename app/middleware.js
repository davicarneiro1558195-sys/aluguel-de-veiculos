
import { NextResponse } from 'next/server';

export async function middleware(request) {
    const caminho = request.nextUrl.pathname;
    const token = request.cookies.get('token')?.value;

    // Páginas públicas
    if (caminho === '/login' || caminho.startsWith('/cadastro')) {
        return NextResponse.next();
    }

    // Sem token, volta para o login
    if (!token) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    try {
        // Valida o token diretamente no backend
        const resposta = await fetch(
            `${process.env.BACKEND_URL || 'http://localhost:3000'}/api/usuarios/me`,
            {
                headers: {
                    cookie: request.headers.get('cookie') || ''
                },
                cache: 'no-store'
            }
        );

        if (!resposta.ok) {
            return NextResponse.redirect(new URL('/login', request.url));
        }

        const usuario = await resposta.json();

        // Verifica as permissões de cada perfil
        if (caminho.startsWith('/admin') && usuario.tipo !== 'ADMINISTRADOR') {
            return NextResponse.redirect(new URL('/login?erro=permissao', request.url));
        }

        if (caminho.startsWith('/agente') && usuario.tipo !== 'AGENTE') {
            return NextResponse.redirect(new URL('/login?erro=permissao', request.url));
        }

        if (caminho.startsWith('/cliente') && usuario.tipo !== 'CLIENTE') {
            return NextResponse.redirect(new URL('/login?erro=permissao', request.url));
        }

        return NextResponse.next();

    } catch (erro) {
        return NextResponse.redirect(new URL('/login', request.url));
    }
}

export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico).*)'
    ]
};

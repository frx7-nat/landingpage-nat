import { quoteLink } from '../data/contact';

const sections = [
    { href: '/portfolio/', label: 'Visão geral' },
    { href: '/filmes/', label: 'Todos os filmes' },
    { href: '/galeria/', label: 'Galeria de fotos' },
    { href: '/portfolio/#servicos', label: 'O que eu faço' },
    { href: '/portfolio/#equipamentos', label: 'Equipamentos' },
    { href: '/portfolio/#sobre-mim', label: 'Quem sou eu' },
    { href: '/portfolio/#frx', label: 'FRX' },
    { href: '/portfolio/#avaliacoes', label: 'Avaliações' },
    { href: '/portfolio/#parceiros', label: 'Parceiros' },
    { href: '/portfolio/#offer', label: 'Contato' },
];

export default function Navbar() {
    return (
        <header className="client-header">
            <div className="client-header-inner">
                <a className="client-brand" href="/" aria-label="Natalier Júnior, início">Natalier <em>Júnior</em></a>
                <nav className="client-primary" aria-label="Navegação principal">
                    <a href="/"><span aria-hidden="true">←</span> Início</a>
                    <a href="/contratacao/">Informações</a>
                    <a className="client-quote" href={quoteLink()} target="_blank" rel="noopener noreferrer">Orçamento <span aria-hidden="true">↗</span></a>
                </nav>
                <details className="client-explore">
                    <summary>Explorar portfólio <span aria-hidden="true">⌄</span></summary>
                    <nav className="client-sections" aria-label="Explorar portfólio">
                        {sections.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
                    </nav>
                </details>
            </div>
        </header>
    );
}

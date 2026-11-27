import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { FilmSelection } from './components/FilmSelection';
import { quoteLink } from './data/contact';
import './index.css';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <div className="min-h-screen bg-gunmetal-950 text-soft-linen-50">
            <header className="border-b border-white/15">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-5 gap-y-2 px-5 py-4 sm:px-8">
                    <a className="brand-link" href="/" aria-label="Natalier Júnior, início">
                        <span className="brand-name">Natalier <em>Júnior</em></span>
                        <span className="brand-caption">Audiovisual estratégico</span>
                    </a>
                    <a href="/portfolio/#galeria" className="inline-flex min-h-11 items-center gap-2 text-sm text-gunmetal-200 hover:text-white"><ArrowLeft size={16} aria-hidden="true" /> Voltar ao site</a>
                </div>
            </header>
            <main>
                <FilmSelection full />
            </main>
            <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-white/15 px-5 py-8 sm:px-8">
                <a href="/portfolio/#servicos" className="inline-flex min-h-11 items-center text-sm text-gunmetal-200 hover:text-white">Fotografia e consultoria</a>
                <a href={quoteLink()} target="_blank" rel="noopener noreferrer" className="action-button">Consultar disponibilidade <ArrowUpRight size={16} aria-hidden="true" /></a>
            </footer>
        </div>
    </StrictMode>,
);

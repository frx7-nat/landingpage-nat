import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight } from 'lucide-react';
import Navbar from './components/Navbar';
import { FilmSelection } from './components/FilmSelection';
import { quoteLink } from './data/contact';
import './index.css';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <div className="min-h-screen bg-gunmetal-950 text-soft-linen-50">
            <Navbar />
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

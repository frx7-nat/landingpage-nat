import { ArrowUpRight } from 'lucide-react';
import { VideoPlayer } from './ui/VideoPlayer';
import { quoteLink } from '../data/contact';

export interface OfferProps { className?: string }
export function Offer({ className = '' }: OfferProps) {
    return (
        <section className={`bg-gunmetal-950 py-20 text-soft-linen-50 md:py-28 ${className}`} id="offer">
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:px-8 lg:grid-cols-2 lg:gap-20">
                <div>
                    <p className="section-label">Orçamento</p>
                    <h2 className="type-heading mb-7">O que vamos <span className="type-editorial">filmar?</span></h2>
                    <p className="mb-9 max-w-sm text-lg text-gunmetal-300">Me conte o que você quer produzir, em qual cidade e para quando. Com esses detalhes, posso consultar a agenda e preparar uma proposta para o seu projeto.</p>
                    <a href={quoteLink()} target="_blank" rel="noopener noreferrer" className="action-button">Consultar disponibilidade <ArrowUpRight size={18} aria-hidden="true" /></a>
                </div>
                <VideoPlayer videoId="ousSScVbkys" title="Apresentação de Natalier Júnior" poster="/about-natalier.jpg" className="w-full" />
            </div>
        </section>
    );
}
export default Offer;

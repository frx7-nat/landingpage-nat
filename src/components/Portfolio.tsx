import { useCallback, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { ProjectDialog } from './ui/ProjectDialog';

const projects = [
    { category: 'Documentário institucional', title: 'Jovens pelo Clima 2025', service: 'um documentário', image: '/jovens-pelo-clima.jpg', videoId: 'cudwsyG2p7Y', vertical: true, gallery: 'reels' },
    { category: 'Material empresarial', title: 'Vulkan Strength', service: 'uma produção para minha marca', image: '/material-empresarial.jpg', gallery: 'marketing' },
    { category: 'Produção de conteúdo', title: 'Aymi Linhares', service: 'conteúdo para redes sociais', image: '/aymi-linhares.jpg', gallery: 'marketing' },
    { category: 'Fotografia esportiva', title: 'Serooclub', service: 'uma cobertura esportiva', image: '/fotografia-esportiva.jpg', gallery: 'esportes' },
    { category: 'Fotografia corporativa', title: 'Câmara de Vereadores de Coreaú 2026', service: 'fotografia corporativa', image: '/camara-coreau.jpg', gallery: 'eventos' },
    { category: 'Eventos', title: 'Virada de ano · Café Jeri', service: 'uma cobertura de evento', image: '/virada-cafe-jeri.png', gallery: 'eventos' },
];

export interface PortfolioProps { className?: string }

export function Portfolio({ className = '' }: PortfolioProps) {
    const [selected, setSelected] = useState<{ index: number; originImage: HTMLImageElement | null } | null>(null);
    const closeProject = useCallback(() => setSelected(null), []);
    const project = selected === null ? null : projects[selected.index];
    return (
        <section id="portfolio" className={`bg-gunmetal-950 pb-20 pt-8 text-soft-linen-50 md:pb-28 ${className}`}>
            <div className="mx-auto max-w-7xl px-6 md:px-8">
                <div className="mb-12 flex flex-wrap items-end justify-between gap-6"><div><p className="section-label">Portfólio</p><h2 className="type-heading">Histórias que<br /><span className="type-editorial">ganharam forma.</span></h2></div><a href="/galeria/" className="inline-flex items-center gap-3 border-b border-white/30 pb-2 text-sm">Galeria fotográfica <ArrowUpRight size={16} /></a></div>
                <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.map((item, index) => (
                        <button key={item.title} onClick={event => { setSelected({ index, originImage: event.currentTarget.querySelector('img') }); }} aria-label={`Abrir projeto — ${item.title}`} className={`group cursor-pointer text-left ${index === 0 ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2' : ''}`}>
                            <div className={`relative overflow-hidden bg-gunmetal-900 ${index === 0 ? 'aspect-[4/3] lg:aspect-auto lg:h-[calc(100%-5.5rem)] lg:min-h-[32rem]' : 'aspect-[16/10]'}`}>
                                <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                <span className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-black/20 backdrop-blur transition-colors group-hover:bg-tomato-500">{item.videoId ? <Play size={19} /> : <ArrowUpRight size={20} />}</span>
                            </div>
                            <p className="mb-2 mt-4 text-xs uppercase tracking-[0.16em] text-tomato-400">{item.category}</p>
                            <h3 className="font-barlow text-xl font-medium leading-tight tracking-tight md:text-2xl">{item.title}</h3>
                        </button>
                    ))}
                </div>
            </div>
            {project && <ProjectDialog {...project} originImage={selected?.originImage} onClose={closeProject} />}
        </section>
    );
}
export default Portfolio;

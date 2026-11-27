import { useState } from 'react';
import { ArrowUpRight, Camera, Lightbulb, Minus, Plus } from 'lucide-react';
import { quoteLink } from '../data/contact';
import { GalleryShowcase } from './GalleryShowcase';

const services = [
    { title: 'Fotografia', icon: Camera, image: '/camara-coreau.jpg', description: 'Coberturas, retratos e editoriais feitos por mim ou pela minha equipe. A fotografia pode acompanhar uma produção em vídeo ou ser contratada para um projeto próprio.', action: 'Pedir orçamento para fotografia', link: quoteLink('fotografia') },
    { title: 'Consultoria', icon: Lightbulb, image: '/material-empresarial.jpg', description: 'Direção criativa detalhista para marcas e profissionais. Orientação tática para elevar o posicionamento visual e a comunicação estética do seu projeto.', action: 'Consultar disponibilidade para direção criativa', link: quoteLink('direção criativa') },
];

export interface CategoriesProps { className?: string }

export function Categories({ className = '' }: CategoriesProps) {
    const [expanded, setExpanded] = useState<number | null>(0);
    return (
        <section id="servicos" className={`bg-gunmetal-950 py-20 text-soft-linen-50 md:py-28 ${className}`}>
            <div className="mx-auto max-w-7xl px-6 md:px-8">
                <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
                    <div><p className="section-label">O que eu faço</p><h2 className="type-heading">Um olhar.<br /><span className="type-editorial">Muitas possibilidades.</span></h2></div>
                    <p className="max-w-xs text-gunmetal-300">Fotografia e consultoria em direção criativa para complementar sua produção ou dar forma a um projeto próprio.</p>
                </div>
                <div className="divide-y divide-white/15 border-y border-white/15">
                    {services.map((service, index) => (
                        <article key={service.title}>
                            <h3><button id={`service-button-${index}`} aria-expanded={expanded === index} aria-controls={`service-panel-${index}`} onClick={() => setExpanded(expanded === index ? null : index)} className="group flex w-full cursor-pointer items-center gap-5 py-7 text-left md:py-9">
                                <service.icon size={22} strokeWidth={1.3} className="text-tomato-400" />
                                <span className="flex-1 font-barlow text-3xl font-medium tracking-tight md:text-5xl">{service.title}</span>
                                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:bg-tomato-500">{expanded === index ? <Minus size={19} /> : <Plus size={19} />}</span>
                            </button></h3>
                            <div id={`service-panel-${index}`} role="region" aria-labelledby={`service-button-${index}`} hidden={expanded !== index}>
                                <div className="grid items-center gap-8 pb-9 md:grid-cols-2 md:gap-16">
                                    <img src={service.image} alt={service.title === 'Consultoria' ? 'Produção de imagem para Vulkan Strength' : 'Fotografia corporativa em Coreaú'} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                                    <div className="max-w-md"><p className="mb-7 text-lg leading-relaxed text-gunmetal-300">{service.description}</p><a href={service.link} className="inline-flex min-h-11 items-center gap-3 border-b border-tomato-500 py-2 text-sm text-soft-linen-50">{service.action} <ArrowUpRight size={17} /></a></div>
                                </div>
                                {service.title === 'Fotografia' && <GalleryShowcase />}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
export default Categories;
